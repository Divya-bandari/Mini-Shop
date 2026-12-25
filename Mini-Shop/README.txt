MINISHOP - BEGINNER SHOPPING WEBSITE

HOW TO RUN
1. Extract Mini-Shop.zip.
2. Open the extracted Mini-Shop folder.
3. Double-click index.html, or open the folder in VS Code and use Live Server.
4. Browse products and click Add to cart.
5. Open Cart to change quantity or remove products.
6. Continue to Checkout and submit the demo form.

TECHNOLOGIES
- HTML
- CSS
- JavaScript
- Local Storage

IMPORTANT
- This is a frontend learning project.
- Cart data is saved in the browser's Local Storage.
- Checkout is only a demonstration. There is no real payment, backend, or order database.
- Product illustrations are local SVG files included in the images folder.
- Google Fonts are optional; the site uses fallback fonts if offline.

LEARNING FILES
- js/products.js: 12 product objects
- js/script.js: product display, search, category filter, add to cart
- js/cart.js: cart display, quantity, remove, total
- js/checkout.js: demo checkout and clearing cart
- css/style.css: website styling

To reset the saved cart during testing, open the browser console and run:
localStorage.removeItem("cart");
