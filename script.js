document.addEventListener('DOMContentLoaded', () => {
    const installBtn = document.getElementById('installBtn');
    
    // Default empty link. The user can update this or call setAppDownloadLink()
    let apkLink = "#"; 

    installBtn.addEventListener('click', (e) => {
        // If the href is still '#' or the variable is '#', we prevent navigation
        if (installBtn.getAttribute('href') === "#" || apkLink === "#") {
            e.preventDefault();
            
            // Add a little shake animation to indicate the link isn't ready
            installBtn.style.transform = 'translateX(5px)';
            setTimeout(() => installBtn.style.transform = 'translateX(-5px)', 100);
            setTimeout(() => installBtn.style.transform = 'translateX(5px)', 200);
            setTimeout(() => installBtn.style.transform = 'translateX(0)', 300);
            
            // Change text temporarily
            const originalHTML = installBtn.innerHTML;
            installBtn.innerHTML = '<i class="fa-solid fa-hourglass-half"></i> Link coming soon!';
            
            setTimeout(() => {
                installBtn.innerHTML = originalHTML;
            }, 2000);
        } else {
            // It will proceed naturally if the href is set
            console.log("Downloading from: ", installBtn.href);
        }
    });
});

// Expose a globally accessible function to easily update the download link
window.setAppDownloadLink = function(url) {
    const installBtn = document.getElementById('installBtn');
    const statusText = document.getElementById('linkStatus');
    
    // Update the button's href attribute directly
    installBtn.href = url;
    
    // Update the UI text to show it's ready
    statusText.innerText = "Ready to download!";
    statusText.style.color = "#4ade80"; // green text
};
