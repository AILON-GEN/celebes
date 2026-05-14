# Guide: Hosting Celebes Indo Harvest React App on WordPress

Because this application is built using **React (Vite)**, it cannot be "installed" as a traditional WordPress theme. However, you can seamlessly integrate it into your WordPress ecosystem using the following methods.

## Step 1: Generate the Production Build
Before uploading, you must build the site to optimize it for performance and compatibility.
1. Run the command: `npm run build`
2. This creates a folder named `dist/` in your project root.
3. The `dist/` folder contains the final `index.html`, Javascript, and CSS files that you will upload to your server.

---

## Method 1: Hosting on a Subdomain (Recommended)
This is the most professional method. It allows you to keep your main WordPress site for blogs/SEO and use this app for the main digital experience.

1. **Create a Subdomain**: In your Hosting CPanel, create a subdomain like `app.celebesindoharvest.com` or `export.celebesindoharvest.com`.
2. **Upload Files**: Use an FTP client (like FileZilla) or CPanel File Manager to upload everything inside the `dist/` folder to the home directory of the subdomain.
3. **Link from WordPress**: In your WordPress Menu, add a "Custom Link" that points to your subdomain.

---

## Method 2: Integrating via Iframe (Easiest)
If you want the app to appear inside an existing WordPress page:

1. **Host the App**: Upload the `dist/` folder to a folder on your server (e.g., `/public_html/app/`).
2. **Embed in WordPress**:
   - Go to your WordPress Page Editor (Gutenberg or Elementor).
   - Add a **Custom HTML** block.
   - Paste this code:
     ```html
     <iframe src="https://yourdomain.com/app/index.html" 
             style="width:100%; height:100vh; border:none;" 
             title="Celebes Indo Harvest App">
     </iframe>
     ```

---

## Method 3: Using a Plugin (Integrated)
You can use a plugin like **"Embed React"** or **"Code Snippets"**:

1. **Upload Assets**: Upload the JS and CSS files from `dist/assets/` to your WordPress Media Library or a custom folder.
2. **Enqueue Scripts**: Use the plugin to load these files on a specific WordPress page.
3. **Container Div**: Add a `<div id="root"></div>` in a Custom HTML block on that page. The React app will "mount" itself into that div.

---

## WhatsApp Connection Note
The "Initiate Connection" button is already coded with:
`https://wa.me/628124258492`
This is your requested number `0812-4258-492` in international format. It will open automatically when users click it.

## Language Switcher
The language switcher is built into the React state. It does not require separate WordPress pages for different languages, making it much faster and cheaper to host than a WordPress multi-language plugin.
