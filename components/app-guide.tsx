type GuideSlug = "editor" | "collage" | "design";

interface GuideContent {
  heading: string;
  intro: string;
  stepsHeading: string;
  steps: { title: string; body: string }[];
  whyHeading: string;
  reasons: { title: string; body: string }[];
  faqHeading: string;
  faqs: { q: string; a: string }[];
}

const GUIDES: Record<GuideSlug, GuideContent> = {
  editor: {
    heading: "Free Browser-Based Photo Editor",
    intro:
      "Image Shuttle's photo editor gives you the everyday retouching tools you need without uploading your pictures to a server. Crop, resize, straighten, color-correct, add text or shapes, and export the finished image at its exact pixel dimensions — all inside your browser, with no account and no watermark.",
    stepsHeading: "How to edit a photo online",
    steps: [
      {
        title: "Open your image",
        body: "Drag a photo onto the canvas or click the upload area to choose a file. Common formats such as JPG, PNG, and WebP work directly in Chrome, Safari, Firefox, and Edge; the file is decoded locally and never sent to a server.",
      },
      {
        title: "Crop, resize, and adjust",
        body: "Use the Adjust panel for brightness, contrast, saturation, hue, blur, sharpen, vignette, and grain. Open Crop or Resize for framing and exact output dimensions, and Rotate for 90° turns and horizontal or vertical flips. Filter presets such as B&W, Sepia, Noir, Pixel, and Invert give you a quick look that you can fine-tune afterwards.",
      },
      {
        title: "Add text and shapes",
        body: "Switch to the Text, Stickers, or Shapes panel to annotate screenshots, add a headline, place an arrow, or cover sensitive details. Layers can be moved, resized, restyled, and reordered before you export.",
      },
      {
        title: "Export at full resolution",
        body: "Choose PNG for transparency, JPG for a small photographic file, or WebP for the best balance on the web. Set the export scale from 1x to 3x, or use Resize when you need an exact width and height such as 512 x 512 px.",
      },
    ],
    whyHeading: "Why use this editor",
    reasons: [
      {
        title: "Private by design",
        body: "Every adjustment and export runs on your device using Canvas and WebGL-backed image filters. Your photos never leave the browser, which makes the editor suitable for personal photos, client work, and confidential screenshots.",
      },
      {
        title: "No watermark or sign-up",
        body: "There is no login wall, no export credit, and no watermark added to your image. Open the page, edit, and download the result immediately.",
      },
      {
        title: "Exact output sizes",
        body: "The Resize tool lets you type the exact width and height you need for an avatar, marketplace listing, or social profile, and the export uses those dimensions rather than the on-screen preview scale.",
      },
      {
        title: "One studio for images",
        body: "Need a smaller file, a different format, or a quick layout? Use the home page compressor for batch compression and JPG, PNG, WebP, or AVIF conversion, or move to the Collage Maker and Design Studio for multi-layer layouts.",
      },
    ],
    faqHeading: "Photo editor FAQ",
    faqs: [
      {
        q: "Does the photo editor upload my images?",
        a: "No. Files are loaded directly into the browser and all edits are rendered locally. Nothing is uploaded to Image Shuttle or any third party.",
      },
      {
        q: "Which image formats can I open and export?",
        a: "You can open common browser-supported image formats such as JPG, PNG, and WebP. You can export the finished result as PNG, JPG, or WebP and adjust the quality for lossy formats.",
      },
      {
        q: "Can I resize a photo to an exact pixel size?",
        a: "Yes. Use Resize to enter the width and height you need, optionally lock the aspect ratio, and apply the change. Exporting then writes the image at that exact output size.",
      },
      {
        q: "Is there a watermark on exported photos?",
        a: "No. Exports never include a watermark, and the editor does not require an account or email address.",
      },
      {
        q: "Can I undo an edit?",
        a: "Yes. The editor keeps an edit history, so you can use Undo and Redo to step backwards or forwards through your adjustments before exporting.",
      },
    ],
  },
  collage: {
    heading: "Free Online Collage Maker",
    intro:
      "Combine several photos into a clean grid, mosaic, or featured layout with Image Shuttle's collage maker. Choose from 20 built-in layouts, pick a square, portrait, landscape, or story aspect ratio, adjust spacing and rounded corners, then export a sharp full-resolution image — without uploading your photos.",
    stepsHeading: "How to make a photo collage",
    steps: [
      {
        title: "Pick a layout and aspect ratio",
        body: "Choose one of the 20 grid and feature layouts, from a simple 2 x 2 grid to asymmetric mosaics. Then select the canvas ratio: 1:1 for social posts, 4:5 or 3:4 for portraits, 16:9 for covers, or 9:16 for stories.",
      },
      {
        title: "Add your photos",
        body: "Click an empty cell to add a photo directly, or batch-add several photos to the photo pool and assign them to cells. Each picture can be dragged to reposition it and zoomed to frame the best part.",
      },
      {
        title: "Style the spacing",
        body: "Fine-tune the inner spacing, outer margin, corner radius, and background color. These controls update the layout live so you can compare a tight mosaic with a spacious, framed collage.",
      },
      {
        title: "Download the collage",
        body: "Export the finished collage as PNG, JPG, or WebP. Collages render on a 2000 px-wide canvas, so the downloaded image stays crisp for sharing, printing, or using as a cover image.",
      },
    ],
    whyHeading: "Why use this collage maker",
    reasons: [
      {
        title: "Your photos stay on your device",
        body: "Photos are read locally and composited in the browser. There is no upload step, no remote processing queue, and no account required.",
      },
      {
        title: "20 layouts, not a fixed template",
        body: "The layout list includes regular grids, featured splits, and asymmetric arrangements for two to nine photos, so you can match the structure to the story instead of squeezing photos into one template.",
      },
      {
        title: "Fine control over the finish",
        body: "Spacing, outer margin, rounded corners, cell pan and zoom, and background color are all adjustable. The result looks intentional rather than a default grid dump.",
      },
      {
        title: "No watermark, full resolution",
        body: "Downloads are clean and full resolution. The collage maker is free to use with no sign-up, and the exported file carries no watermark.",
      },
    ],
    faqHeading: "Collage maker FAQ",
    faqs: [
      {
        q: "How many photos can I put in a collage?",
        a: "The built-in layouts support two up to nine photos depending on the arrangement. You can add extra photos to the pool and reuse them while trying different layouts.",
      },
      {
        q: "Are my photos uploaded when I make a collage?",
        a: "No. Photos are opened and rendered entirely in your browser, so the files stay on your device throughout the editing and export process.",
      },
      {
        q: "What size is the exported collage?",
        a: "The collage canvas is rendered at 2000 px wide. The height follows the selected aspect ratio, for example 2000 x 2000 for 1:1 or 2000 x 1125 for 16:9. You can choose PNG, JPG, or WebP as the output format.",
      },
      {
        q: "Can I adjust how a photo is framed inside a cell?",
        a: "Yes. Select the cell and drag the photo to pan, or use the zoom control to crop more tightly inside the cell. Spacing, outer margin, corner radius, and background color can all be changed globally.",
      },
      {
        q: "Does the collage maker add a watermark?",
        a: "No. The exported collage has no watermark and the tool does not require an account.",
      },
    ],
  },
  design: {
    heading: "Free Browser-Based Graphic Design Studio",
    intro:
      "Create social cards, YouTube thumbnails, posters, stories, and simple logos in your browser with Image Shuttle's Design Studio. Start from a template or a custom canvas size, combine text, shapes, images, and stickers on layers, and export a clean PNG, JPG, or WebP without paying for custom dimensions.",
    stepsHeading: "How to design a graphic online",
    steps: [
      {
        title: "Choose a template or canvas size",
        body: "Start with a ready-made layout such as an Open Graph card, YouTube thumbnail, quote post, sale poster, monogram logo, Facebook cover, story, birthday card, or minimal announcement. You can also enter any custom width and height — custom canvas sizes are free.",
      },
      {
        title: "Build the design in layers",
        body: "Add and arrange text, shapes, images, and stickers. Move layers up or down, duplicate or delete them, center elements horizontally or vertically, and adjust fill, outline, opacity, and corner radius. A solid or gradient background can be changed at any time.",
      },
      {
        title: "Refine and compare",
        body: "Use Undo and Redo while experimenting, and switch templates or canvas presets without leaving the page. Everything updates on the canvas immediately, so you can judge spacing and hierarchy as you work.",
      },
      {
        title: "Export your graphic",
        body: "Download the finished design as PNG, JPG, or WebP at the canvas resolution. The export has no watermark, and the file is generated locally in your browser.",
      },
    ],
    whyHeading: "Why use this design tool",
    reasons: [
      {
        title: "Custom sizes without a paywall",
        body: "Many online design tools reserve custom dimensions for paid plans. Here you can type any width and height you need, alongside presets for common social and print formats.",
      },
      {
        title: "A practical template set",
        body: "The included templates cover the graphics most often needed by creators and small businesses: link cards, video thumbnails, social posts, stories, sale posters, covers, and simple marks.",
      },
      {
        title: "Layered editing in the browser",
        body: "Text, shapes, images, and stickers are independent layers that can be selected, resized, restyled, and reordered. Your work is rendered locally, so nothing is uploaded.",
      },
      {
        title: "No watermark, no account",
        body: "Open the studio and start designing. There is no sign-up requirement and no watermark on exports.",
      },
    ],
    faqHeading: "Design studio FAQ",
    faqs: [
      {
        q: "Can I use a custom canvas size for free?",
        a: "Yes. Enter any width and height in the canvas panel. Custom dimensions are not locked behind a paid plan, and common presets such as 1200 x 630, 1280 x 720, 1080 x 1080, and 1080 x 1920 are also available.",
      },
      {
        q: "Does the design studio upload my images?",
        a: "No. Images you add to a design are loaded in the browser and composited locally. The tool runs on your device and does not require an account.",
      },
      {
        q: "Which file formats can I export?",
        a: "You can export the finished design as PNG (best for crisp text and transparency), JPG (smaller photographic files), or WebP (small files for the web).",
      },
      {
        q: "What templates are included?",
        a: "Templates include a blank canvas, Open Graph link card, YouTube thumbnail, quote post, sale poster, monogram logo, Facebook cover, story, birthday card, and minimal announcement layout.",
      },
      {
        q: "Can I edit text, shapes, and stickers separately?",
        a: "Yes. Each element is a layer. Select a layer to move, resize, restyle, reorder, duplicate, or delete it, and use Undo and Redo to experiment safely.",
      },
    ],
  },
};

export function AppGuide({ slug }: { slug: GuideSlug }) {
  const guide = GUIDES[slug];
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: guide.stepsHeading,
    step: guide.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: step.body,
    })),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <div className="mx-auto mt-16 max-w-4xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section>
        <h2 className="text-2xl font-bold">{guide.heading}</h2>
        <p className="mt-4 text-muted-foreground">{guide.intro}</p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">{guide.stepsHeading}</h2>
        <ol className="mt-6 space-y-5">
          {guide.steps.map((step, index) => (
            <li key={step.title} className="flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {index + 1}
              </span>
              <div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="mt-1 text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">{guide.whyHeading}</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {guide.reasons.map((reason) => (
            <div key={reason.title}>
              <h3 className="font-semibold">{reason.title}</h3>
              <p className="mt-1 text-muted-foreground">{reason.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">{guide.faqHeading}</h2>
        <div className="mt-6 space-y-6">
          {guide.faqs.map((faq) => (
            <div key={faq.q}>
              <h3 className="font-semibold">{faq.q}</h3>
              <p className="mt-1 text-muted-foreground">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
