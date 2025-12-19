import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode?: boolean;
  language?: 'fr' | 'ar';
}

export function CartSidebar({ isOpen, onClose, darkMode = false, language = 'fr' }: CartSidebarProps) {
  const { items, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const text = {
    fr: {
      cart: 'Panier',
      empty: 'Votre panier est vide',
      total: 'Total',
      clear: 'Vider le panier',
      orderWhatsApp: 'Commander via WhatsApp',
      items: 'articles',
    },
    ar: {
      cart: 'السلة',
      empty: 'سلتك فارغة',
      total: 'المجموع',
      clear: 'إفراغ السلة',
      orderWhatsApp: 'اطلب عبر واتساب',
      items: 'عناصر',
    },
  };

  const t = text[language];

  const handleWhatsAppOrder = () => {
    if (items.length === 0) return;

    const message = items.map(item =>
      `${item.product_name} - ${item.variant.color} - ${item.variant.storage} x${item.quantity} = ${formatPrice(Number(item.variant.price) * item.quantity)}`
    ).join('\n');

    const total = formatPrice(getTotalPrice());
    const fullMessage = `${language === 'fr' ? 'Commande' : 'طلب'}:\n\n${message}\n\n${t.total}: ${total}`;
    const encodedMessage = encodeURIComponent(fullMessage);
    window.open(`https://wa.me/+212600000000?text=${encodedMessage}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />

      <div className={`fixed top-0 right-0 h-full w-full sm:w-96 ${
        darkMode ? 'bg-slate-900' : 'bg-white'
      } shadow-2xl z-50 transform transition-transform duration-300 overflow-hidden flex flex-col`}>
        <div className={`flex items-center justify-between p-4 border-b ${
          darkMode ? 'border-slate-800' : 'border-slate-200'
        }`}>
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-blue-400" />
            <h2 className={`text-xl font-bold ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              {t.cart}
            </h2>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'
            }`}
          >
            <X className={`w-5 h-5 ${darkMode ? 'text-white' : 'text-slate-900'}`} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full">
              <ShoppingBag className={`w-16 h-16 mb-4 ${
                darkMode ? 'text-slate-700' : 'text-slate-300'
              }`} />
              <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>
                {t.empty}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.product_id}-${item.variant.id}`}
                  className={`flex gap-4 p-4 rounded-lg ${
                    darkMode ? 'bg-slate-800' : 'bg-slate-50'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.product_name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-semibold text-sm mb-1 truncate ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {item.product_name}
                    </h3>
                    <p className={`text-xs mb-2 ${
                      darkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      {item.variant.color} - {item.variant.storage}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.product_id, item.variant.id, item.quantity - 1)}
                          className={`p-1 rounded ${
                            darkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-200 hover:bg-slate-300'
                          }`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className={`text-sm font-semibold min-w-[20px] text-center ${
                          darkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product_id, item.variant.id, item.quantity + 1)}
                          className={`p-1 rounded ${
                            darkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-200 hover:bg-slate-300'
                          }`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product_id, item.variant.id)}
                        className="p-1 text-red-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className={`text-sm font-bold mt-2 ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {formatPrice(Number(item.variant.price) * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className={`border-t p-4 space-y-3 ${
            darkMode ? 'border-slate-800' : 'border-slate-200'
          }`}>
            <div className="flex justify-between items-center">
              <span className={`text-lg font-bold ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                {t.total}
              </span>
              <span className={`text-2xl font-bold ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                {formatPrice(getTotalPrice())}
              </span>
            </div>

            <button
              onClick={handleWhatsAppOrder}
              className="w-full py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              {t.orderWhatsApp}
            </button>

            <button
              onClick={clearCart}
              className={`w-full py-2 ${
                darkMode ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
              } font-semibold rounded-lg transition-colors`}
            >
              {t.clear}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
