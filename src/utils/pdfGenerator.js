import { supabase } from '../lib/supabaseClient';

export const generatePDF = async (elementId, filename = 'resume.pdf', session) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  try {
    const html2canvas = (await import('html2canvas')).default;
    const { jsPDF } = await import('jspdf');

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    
    // Save locally
    pdf.save(filename);

    // Save to Supabase Storage if user is authenticated
    if (session) {
      // Get the PDF as a Blob
      const pdfBlob = pdf.output('blob');
      
      const filePath = `${session.user.id}/${Date.now()}_${filename}`;
      
      // Upload to Storage
      const { data, error: uploadError } = await supabase.storage
        .from('resumes_bucket')
        .upload(filePath, pdfBlob, {
          contentType: 'application/pdf',
          upsert: false
        });

      if (uploadError) {
        console.error('Failed to upload PDF to cloud:', uploadError);
        return;
      }

      // Update Database with the public URL
      const { data: publicUrlData } = supabase.storage
        .from('resumes_bucket')
        .getPublicUrl(filePath);

      if (publicUrlData) {
        await supabase
          .from('resumes')
          .update({ pdf_url: publicUrlData.publicUrl })
          .eq('user_id', session.user.id);
      }
    }
    
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Failed to generate PDF. Please try again.');
  }
};
