/* Shopify Buy Button bootstrapper
   – No backend needed. Paste your Shopify info as data attributes on any .buy-slot.
   – Supports data-type="product" or data-type="collection"
   – Required data attributes per slot:
       data-domain="YOUR-SHOP.myshopify.com"
       data-storefront-access-token="YOUR_STOREFRONT_ACCESS_TOKEN"
       data-product-id="1234567890"         (for product)
       data-variant-id="1234567890"         (optional, default = first available variant)
       data-collection-id="1234567890"      (for collection)
       data-button-text="Buy Now – $XX.XX"  (optional)
*/
(function(){
  const SdkUrl = 'https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js';

  function loadSdk(){
    return new Promise((resolve) => {
      if (window.ShopifyBuy){
        return resolve(window.ShopifyBuy);
      }
      const script = document.createElement('script');
      script.async = true;
      script.src = SdkUrl;
      script.onload = () => resolve(window.ShopifyBuy);
      document.head.appendChild(script);
    });
  }

  function initClient(domain, token){
    return window.ShopifyBuy.buildClient({
      domain: domain,
      storefrontAccessToken: token
    });
  }

  function mountProduct(ui, client, el){
    const productId = el.dataset.productId;
    const variantId = el.dataset.variantId || undefined;
    const text = el.dataset.buttonText || 'Buy Now';
    if (!productId){
      el.innerHTML = placeholder('Set data-product-id.');
      return;
    }
    ui.createComponent('product', {
      id: productId,
      variantId,
      node: el,
      moneyFormat: '%24%7B%7Bamount%7D%7D', // ${{amount}}
      options: {
        product: {
          iframe: false,
          contents: { img: false, title: false, price: true },
          text: { button: text },
          styles: {
            product: { '@media (min-width: 0px)': { 'text-align': 'left' } },
            button: {
              'background-color': '#0ea5e9', 'border-radius': '9999px', 'padding': '12px 18px',
              'font-weight': '700'
            },
            price: { 'font-weight': '700' }
          }
        },
        cart: { startOpen: false, styles: { button: { 'background-color': '#0ea5e9' }}},
        modalProduct: { contents: { img: true, imgWithCarousel: false, button: true }},
        toggle: { styles: { toggle: { 'background-color': '#0ea5e9' } } }
      }
    });
  }

  function mountCollection(ui, client, el){
    const collectionId = el.dataset.collectionId;
    const text = el.dataset.buttonText || 'Shop Bundle';
    if (!collectionId){
      el.innerHTML = placeholder('Set data-collection-id.');
      return;
    }
    ui.createComponent('collection', {
      id: collectionId,
      node: el,
      moneyFormat: '%24%7B%7Bamount%7D%7D',
      options: {
        product: {
          iframe: false,
          contents: { img: true, title: true, price: true, button: true },
          text: { button: text },
          styles: {
            button: {
              'background-color': '#0ea5e9', 'border-radius': '9999px', 'padding': '12px 18px',
              'font-weight': '700'
            }
          }
        },
        cart: { startOpen: false, styles: { button: { 'background-color': '#0ea5e9' }}},
        toggle: { styles: { toggle: { 'background-color': '#0ea5e9' } } }
      }
    });
  }

  function placeholder(msg){
    return `<button type="button" style="width:100%;padding:.9rem 1rem;border-radius:9999px;border:2px solid #e2e8f0;background:#fff;font-weight:700;cursor:pointer" aria-label="Configuration needed" onclick="alert('Configure Shopify Buy Button data attributes on this element. ${msg}')">
      Configure Buy Button
    </button>`;
  }

  function init(){
    const slots = Array.from(document.querySelectorAll('.buy-slot'));
    if (!slots.length) return;

    // Validate and group by credentials (domain + token)
    loadSdk().then(ShopifyBuy => {
      const groups = new Map();
      for (const el of slots){
        const domain = el.dataset.domain;
        const token  = el.dataset.storefrontAccessToken;
        if (!domain || !token){
          el.innerHTML = placeholder('Set data-domain and data-storefront-access-token.');
          continue;
        }
        const key = `${domain}|${token}`;
        if (!groups.has(key)){
          const client = initClient(domain, token);
          const ui = ShopifyBuy.UI.init(client);
          groups.set(key, { client, ui, els: [] });
        }
        groups.get(key).els.push(el);
      }

      // Mount
      for (const { ui, els } of groups.values()){
        for (const el of els){
          const type = (el.dataset.type || 'product').toLowerCase();
          if (type === 'collection') mountCollection(ui, null, el);
          else mountProduct(ui, null, el);
        }
      }
    });
  }

  if (document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();