document.addEventListener('DOMContentLoaded', () => {
  const cartContainer = document.querySelector('.cart__products');

  if (!cartContainer) return;

  document.addEventListener('click', (event) => {
    const target = event.target;

    if (target.classList.contains('product__quantity-control_inc')) {
      const valueElement = target.closest('.product__quantity-controls').querySelector('.product__quantity-value');
      valueElement.textContent = parseInt(valueElement.textContent, 10) + 1;
      return;
    }
    if (target.classList.contains('product__quantity-control_dec')) {
      const valueElement = target.closest('.product__quantity-controls').querySelector('.product__quantity-value');
      let count = parseInt(valueElement.textContent, 10);
      if (count > 1) valueElement.textContent = count - 1;
      return;
    }

    if (target.classList.contains('product__add')) {
      const productCard = target.closest('.product');
      if (!productCard) return;

      const productId = productCard.dataset.id;
      const productImage = productCard.querySelector('.product__image');
      const productImageSrc = productImage.getAttribute('src');
      const quantityValueElement = productCard.querySelector('.product__quantity-value');
      const addedQuantity = parseInt(quantityValueElement.textContent, 10);

      let cartProduct = cartContainer.querySelector(`.cart__product[data-id="${productId}"]`);

      if (cartProduct) {
        const countElement = cartProduct.querySelector('.cart__product-count');
        countElement.textContent = parseInt(countElement.textContent, 10) + addedQuantity;
      } else {
        cartProduct = document.createElement('div');
        cartProduct.className = 'cart__product';
        cartProduct.dataset.id = productId;
        cartProduct.innerHTML = `
          <img class="cart__product-image" src="${productImageSrc}">
          <div class="cart__product-count">${addedQuantity}</div>
        `;
        cartContainer.appendChild(cartProduct);
      }

      const cartImage = cartProduct.querySelector('.cart__product-image');
      animateFlyingImage(productImage, cartImage);

      quantityValueElement.textContent = '1';
    }
  });

  function animateFlyingImage(sourceImg, targetImg) {
    const sourceRect = sourceImg.getBoundingClientRect();
    const targetRect = targetImg.getBoundingClientRect();

    const cloneImg = sourceImg.cloneNode();
    cloneImg.style.position = 'fixed';
    cloneImg.style.zIndex = '10000';
    cloneImg.style.width = `${sourceRect.width}px`;
    cloneImg.style.height = `${sourceRect.height}px`;
    
    let currentX = sourceRect.left;
    let currentY = sourceRect.top;
    cloneImg.style.left = `${currentX}px`;
    cloneImg.style.top = `${currentY}px`;
    
    document.body.appendChild(cloneImg);

    const diffX = targetRect.left - sourceRect.left;
    const diffY = targetRect.top - sourceRect.top;

    const totalSteps = 30; 
    const stepTime = 16;   
    
    const stepX = diffX / totalSteps;
    const stepY = diffY / totalSteps;
    const stepWidth = (targetRect.width - sourceRect.width) / totalSteps;
    const stepHeight = (targetRect.height - sourceRect.height) / totalSteps;

    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;

      currentX += stepX;
      currentY += stepY;
      
      cloneImg.style.left = `${currentX}px`;
      cloneImg.style.top = `${currentY}px`;
      
      cloneImg.style.width = `${sourceRect.width + (stepWidth * currentStep)}px`;
      cloneImg.style.height = `${sourceRect.height + (stepHeight * currentStep)}px`;

      if (currentStep >= totalSteps) {
        clearInterval(interval);
        cloneImg.remove();
      }
    }, stepTime);
  }
});


