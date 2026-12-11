# Singh Driving School website

This is a free static website designed for GitHub Pages.

## The only file you need to edit: `content.json`

All website wording and business details are stored in the file named **content.json** in the main project folder. To make a change:

1. Open your GitHub repository.
2. Click `content.json`.
3. Click the pencil icon (Edit this file).
4. Change only the text between quotation marks. Keep the key names, quotation marks, commas, and braces as they are.
5. Click **Commit changes**. GitHub Pages will publish the update automatically.

You do not need to edit `index.html`, `style.css`, or `script.js`.

### Examples

- Change the main headline: edit `hero_heading`.
- Change the phone number: edit `phone`.
- Change WhatsApp: edit `whatsapp` using country code and digits only (example: `919876543210`).
- Change the address: edit `address`.
- Change opening hours: edit `opening_hours`.
- Change a service description: edit `feature_one_description`, `feature_two_description`, or `feature_three_description`.
- Change customer review text: edit the `review_*` fields.

### Important

- Keep the JSON format valid. Do not remove quotation marks or commas.
- Phone and WhatsApp numbers should include the country code; WhatsApp should contain digits only.
- `hero_image` is the path to the homepage image. Upload a new image into the `uploads` folder and update this value if you want to replace it.
- Google rating and review text are manually entered details; they do not automatically sync with Google.

## Publish with GitHub Pages

In your GitHub repository, open **Settings → Pages** and select **Deploy from a branch**, choose the `main` branch and `/ (root)`, then Save.
