// PDF Generation using html2pdf.js
document.getElementById('download-btn').addEventListener('click', () => {
    const element = document.getElementById('resume-preview');
    const name = resumeData.personal.name || 'Your';
    const filename = `${name.replace(/\s+/g, '_')}_Resume.pdf`;

    // Modern browsers might need a slight delay to ensure all images/styles are loaded
    const opt = {
        margin: 0,
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
            scale: 2, 
            useCORS: true, 
            letterRendering: true,
            scrollX: 0,
            scrollY: 0
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    // Show loading state on button
    const btn = document.getElementById('download-btn');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i data-lucide="loader" class="animate-spin"></i> Generating...';
    lucide.createIcons();
    btn.disabled = true;

    // Generate PDF
    html2pdf().from(element).set(opt).save().then(() => {
        // Restore button state
        btn.innerHTML = originalHTML;
        btn.disabled = false;
        lucide.createIcons();
    }).catch(err => {
        console.error('PDF Generation Error:', err);
        alert('Could not generate PDF. Please try again.');
        btn.innerHTML = originalHTML;
        btn.disabled = false;
        lucide.createIcons();
    });
});
