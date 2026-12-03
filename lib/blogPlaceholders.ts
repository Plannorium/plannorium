/** Tiny blurred previews, so blog images never start as empty boxes. Add one line per new image:
 *  ffmpeg -i public/blog/NAME.jpg -vf scale=16:-2 -f image2pipe -c:v png - | cwebp -q 40 -o - -- - | base64 */
export const blogPlaceholders: Record<string, string> = {
  '/blog/dtac-checklist.jpg': 'data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAQCdASoQAAgAA4BaJaQAD45NPsNdLDgA/uGXdGUZkhrrtweUrwX/vVs35CsN2TkmGDrpg7QtXcSjj7KlXaVQiYCe67tY6DsgAAAA',
  '/blog/esign-comparison.jpg': 'data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADwAQCdASoQAAgAA4BaJYwCdAEe1VIQ3hAA/tKkCAoAvhhJ9Z1RTwbql6BzU1IkWNEqmo1jT2T7an19ZSjmf7ny4CLXpborAIAAAA==',
  '/blog/fragmented-systems.jpg': 'data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAABQAgCdASoQAAgAA4BaJQBOhxAAKZyMvYwXNAAA/rXzy50yMkLq1fkH0TPEnQs8Yv33U5Xvypzm2JsuFvBaA4vhbacNklKaYCczcSwAAAA=',
  '/blog/hipaa-esign.jpg': 'data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAACwAQCdASoQAAgAA4BaJQBOgBcwHGAAAP7c4VRRPrEgP924aSmSsVTmgbSo/r9sIlw8Um3BlJEa7x+bi2x7G6lfdlaAAAAA',
  '/blog/multi-party-consent.jpg': 'data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAAAwAgCdASoQAAgAA4BaJZQC7AYt9WbB0hqoAAD+8Bi9QNjyvBrkmeEgjrnDQMk8l/5JxykzCH61FYjNBXFqo1FTPqf/AH1cQKZiI1MvSXzwPIoThp1qIAAA',
};
