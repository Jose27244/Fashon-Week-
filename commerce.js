/* =========================================================
   FASHION WEEK — ACCIONES COMERCIALES DINÁMICAS
   WhatsApp, consulta de productos y comprobante local.
   No procesa pagos ni envía pedidos a un servidor.
   ========================================================= */
'use strict';

(() => {
  const $ = (selector, root = document) => root.querySelector(selector);

  function getWhatsAppNumber() {
    return String(window.FW_CONFIG?.whatsapp || '').replace(/\D/g, '');
  }

  function makeWhatsAppUrl(message = 'Hola, quisiera recibir información sobre FASHION WEEK.') {
    const phone = getWhatsAppNumber();
    const base = phone.length >= 8 ? `https://wa.me/${phone}` : 'https://wa.me/';
    return `${base}?text=${encodeURIComponent(message)}`;
  }

  function openWhatsApp(message) {
    const url = makeWhatsAppUrl(message);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.position = 'absolute';
    link.style.left = '-9999px';
    document.body.appendChild(link);
    link.click();
    link.remove();

    if (typeof window.showToast === 'function') {
      if (getWhatsAppNumber().length >= 8) {
        window.showToast('Abriendo el chat de FASHION WEEK en WhatsApp.');
      } else {
        window.showToast('WhatsApp se abrió con el mensaje preparado. Configura el número de la tienda para dirigirlo directamente.');
      }
    }
  }

  function getOrders() {
    try {
      const value = JSON.parse(localStorage.getItem('fw_orders_v3') || '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  function latestOrder() {
    const orders = getOrders();
    return orders.length ? orders[orders.length - 1] : null;
  }

  function formatMoney(value) {
    return `S/ ${Number(value || 0).toFixed(2)}`;
  }

  function receiptText(order) {
    const lines = [
      'FASHION WEEK — RESUMEN DE PEDIDO',
      'FORMAL ATELIER',
      '========================================',
      `Código: ${order.number || 'No disponible'}`,
      `Fecha: ${order.createdAt ? new Date(order.createdAt).toLocaleString('es-PE') : 'No disponible'}`,
      `Cliente: ${order.customer?.name || 'No registrado'}`,
      `Correo: ${order.customer?.email || 'No registrado'}`,
      `Teléfono: ${order.customer?.phone || 'No registrado'}`,
      '',
      'PRENDAS',
      '----------------------------------------'
    ];

    (order.items || []).forEach(item => {
      const name = item.name || `Producto ${item.id || ''}`;
      const unit = Number(item.unitPrice || 0);
      lines.push(`${item.qty || 1} x ${name} | Talla ${item.size || '-'} | ${formatMoney(unit * Number(item.qty || 1))}`);
    });

    lines.push(
      '----------------------------------------',
      `Subtotal: ${formatMoney(order.subtotal)}`,
      `Descuento: ${formatMoney(order.discount)}`,
      `Total de prendas: ${formatMoney(order.total)}`,
      `Envío: ${order.shipping || 'Por cotizar'}`,
      `Estado: ${order.status || 'Registrado (demostración)'}`,
      '',
      'Este documento es un resumen demostrativo local.',
      'No se realizó ningún cobro ni se contrató un envío.'
    );
    return lines.join('\n');
  }

  function downloadReceipt() {
    const order = latestOrder();
    if (!order) {
      if (typeof window.showToast === 'function') window.showToast('Todavía no hay un pedido registrado para descargar.');
      return;
    }
    const blob = new Blob([receiptText(order)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `FASHION_WEEK_${order.number || 'PEDIDO'}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    if (typeof window.showToast === 'function') window.showToast('Resumen del pedido descargado.');
  }

  function orderWhatsAppMessage(order) {
    const items = (order.items || []).map(item =>
      `• ${item.qty || 1} x ${item.name || `Producto ${item.id || ''}`} — talla ${item.size || '-'} — ${formatMoney(Number(item.unitPrice || 0) * Number(item.qty || 1))}`
    ).join('\n');
    return [
      'Hola, FASHION WEEK. Quisiera consultar mi pedido registrado en la demostración.',
      `Código: ${order.number || '-'}`,
      items,
      `Total de prendas: ${formatMoney(order.total)}`,
      'Entiendo que el envío y el pago deben confirmarse con la tienda.'
    ].filter(Boolean).join('\n');
  }

  function bindWhatsAppActions() {
    const defaultMessage = 'Hola, FASHION WEEK. Quisiera recibir información sobre su colección de ropa formal.';
    const floating = $('#whatsappButton');
    const footer = $('#footerWhatsApp');
    if (floating) floating.onclick = () => openWhatsApp(defaultMessage);
    if (footer) footer.onclick = () => openWhatsApp(defaultMessage);

    const contactDirect = $('#contactWhatsAppDirect');
    if (contactDirect) {
      contactDirect.addEventListener('click', () => {
        const name = $('#contactName')?.value.trim() || '';
        const email = $('#contactEmail')?.value.trim() || '';
        const subject = $('#contactSubject')?.value || 'Consulta general';
        const body = $('#contactMessage')?.value.trim() || '';
        const message = [
          'Hola, FASHION WEEK. Quisiera realizar una consulta.',
          name && `Nombre: ${name}`,
          email && `Correo: ${email}`,
          `Motivo: ${subject}`,
          body && `Mensaje: ${body}`
        ].filter(Boolean).join('\n');
        openWhatsApp(message);
      });
    }

    const detailRoot = $('#productDetail');
    if (detailRoot) {
      detailRoot.addEventListener('click', event => {
        const button = event.target.closest('[data-product-whatsapp]');
        if (!button) return;
        const name = button.dataset.productName || 'una prenda';
        const price = Number(button.dataset.productPrice || 0);
        openWhatsApp(`Hola, FASHION WEEK. Quisiera más información sobre ${name}. Precio referencial: ${formatMoney(price)}. ¿Podrían confirmarme tallas y disponibilidad?`);
      });
    }

    const cartButton = $('#cartWhatsAppButton');
    if (cartButton) {
      cartButton.addEventListener('click', () => {
        let cart = [];
        try { cart = JSON.parse(localStorage.getItem('fw_cart_v3') || '[]'); } catch { cart = []; }
        if (!Array.isArray(cart) || !cart.length) {
          if (typeof window.showToast === 'function') window.showToast('Tu carrito está vacío.');
          return;
        }
        const items = cart.map(item => {
          const product = typeof PRODUCTS !== 'undefined' ? PRODUCTS.find(p => p.id === Number(item.id)) : null;
          return `• ${item.qty || 1} x ${product?.name || `Producto ${item.id}`} — talla ${item.size || '-'}`;
        }).join('\n');
        openWhatsApp(`Hola, FASHION WEEK. Quisiera consultar disponibilidad y costo de envío de estas prendas:\n${items}`);
      });
    }

    const orderButton = $('#confirmationWhatsAppButton');
    if (orderButton) {
      orderButton.addEventListener('click', () => {
        const order = latestOrder();
        if (!order) {
          if (typeof window.showToast === 'function') window.showToast('No se encontró el pedido en este navegador.');
          return;
        }
        openWhatsApp(orderWhatsAppMessage(order));
      });
    }

    const receiptButton = $('#downloadReceiptButton');
    if (receiptButton) receiptButton.addEventListener('click', downloadReceipt);
  }

  function bindAccessibleShortcuts() {
    // La tecla Escape y los enlaces del footer ya se gestionan en los módulos principales.
    // Este bloque evita enlaces vacíos en redes sociales si todavía no hay perfiles configurados.
    const social = $('#socialLinks');
    if (social && !social.querySelector('a')) {
      social.textContent = 'Perfiles oficiales por configurar.';
    }
  }

  window.FW_OPEN_WHATSAPP = openWhatsApp;
  window.FW_WHATSAPP_URL = makeWhatsAppUrl;

  document.addEventListener('DOMContentLoaded', () => {
    bindWhatsAppActions();
    bindAccessibleShortcuts();
  });
})();
