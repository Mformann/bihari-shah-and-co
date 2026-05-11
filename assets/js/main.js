document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.querySelector('button.md\\:hidden');
    const navLinksContainer = document.querySelector('nav');
    
    if (mobileMenuBtn && navLinksContainer) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinksContainer.classList.toggle('hidden');
            navLinksContainer.classList.toggle('flex');
            navLinksContainer.classList.toggle('flex-col');
            navLinksContainer.classList.toggle('absolute');
            navLinksContainer.classList.toggle('top-20');
            navLinksContainer.classList.toggle('left-0');
            navLinksContainer.classList.toggle('w-full');
            navLinksContainer.classList.toggle('bg-surface');
            navLinksContainer.classList.toggle('p-4');
            navLinksContainer.classList.toggle('shadow-lg');
            navLinksContainer.classList.toggle('z-40');
        });
    }
});
