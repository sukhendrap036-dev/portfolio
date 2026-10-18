# Portfolio Media Directory

Drop your high-resolution images, video clips, or animated previews in this folder.

### Supported File Types:
- **Images:** `.jpg`, `.png`, `.webp`, `.svg`
- **Video:** `.mp4`, `.webm`

### How to link your files:
Open `/src/data/portfolioData.js` and update the `image` or `videoUrl` fields with the relative path:
```javascript
{
  id: "proj-1",
  title: "My Educational Campaign Video",
  // Put your file path here:
  image: "/portfolio/my-project-thumbnail.webp",
  videoUrl: "/portfolio/my-project-video.mp4",
  ...
}
```
If you don't supply an image, an elegant, responsive editorial placeholder canvas is rendered automatically with zero broken images or empty containers.
