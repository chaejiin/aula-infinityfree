document.addEventListener("DOMContentLoaded", () => {
    // Selecionando elementos usando as classes BEM
    const slides = document.querySelectorAll('.slide');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const progressContainer = document.getElementById('progress-container');

    let currentSlide = 0;
    const totalSlides = slides.length;

    // 1. Criar as bolinhas de progresso dinamicamente
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.classList.add('controls__dot');
        if (i === 0) dot.classList.add('controls__dot--active');
        
        // Adicionar evento de clique em cada bolinha
        dot.addEventListener('click', () => goToSlide(i));
        progressContainer.appendChild(dot);
    }

    const dots = document.querySelectorAll('.controls__dot');

    // 2. Função principal para atualizar a interface
    function updateSlide() {
        // Atualizar Slides
        slides.forEach((slide, index) => {
            slide.classList.remove('slide--active');
            if (index === currentSlide) {
                slide.classList.add('slide--active');
            }
        });

        // Atualizar Bolinhas
        dots.forEach((dot, index) => {
            dot.classList.remove('controls__dot--active');
            if (index === currentSlide) {
                dot.classList.add('controls__dot--active');
            }
        });

        // Atualizar estado dos botões
        btnPrev.disabled = currentSlide === 0;
        
        if (currentSlide === totalSlides - 1) {
            btnNext.innerText = "Finalizar Aula";
        } else {
            btnNext.innerText = "Próximo";
        }
    }

    // 3. Funções de navegação
    function nextSlide() {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            updateSlide();
        } else {
            alert("Parabéns por concluir a aula sobre InfinityFree!");
        }
    }

    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            updateSlide();
        }
    }

    function goToSlide(index) {
        currentSlide = index;
        updateSlide();
    }

    // 4. Listeners dos botões
    btnNext.addEventListener('click', nextSlide);
    btnPrev.addEventListener('click', prevSlide);

    // Inicializar o primeiro slide correto
    updateSlide();
});