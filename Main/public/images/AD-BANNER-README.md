# Ad Banner Image

## Requirements

Place your ad banner image at: `public/images/ad-banner.jpg`

### Recommended Specifications:
- **Dimensions**: 1920x80px (desktop) or higher resolution
- **Format**: JPG, PNG, or WebP
- **File Size**: < 200KB for optimal loading
- **Aspect Ratio**: Wide horizontal banner (24:1 ratio)

### Design Guidelines:
- Keep important content centered
- Use clear, readable text
- High contrast for visibility
- Mobile-friendly design (visible at small sizes)
- Consider both light and dark mode viewing

### Example Sizes:
- Desktop: 1920x80px
- Tablet: 1024x48px  
- Mobile: 750x40px

The component will automatically scale the image to fit the banner height:
- Mobile: 40px height
- Desktop: 48px height

## Customization

To change the ad banner, edit `components/app-shell.tsx`:

```tsx
<AdBanner 
  imageUrl="/images/your-ad-banner.jpg"
  linkUrl="https://your-link.com"
  altText="Your Ad Description"
  dismissible={true}
/>
```

## Placeholder

If no image is available, create a simple banner with:
- Background color
- Centered text/logo
- Call-to-action button

You can also temporarily disable the ad banner by commenting out the `<AdBanner />` component in `app-shell.tsx`.

