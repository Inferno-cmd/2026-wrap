/*
  Pictures for the page. Every slot already has a finished illustration (no faces, no labels),
  so the site looks complete as it is. To use your own picture for a slot, add a file named after it
  in src/assets/photos and it replaces the illustration:
    hero.jpg
    dream-1.jpg  dream-2.jpg  dream-3.jpg
    business-1.jpg  business-2.jpg  business-3.jpg
    fun-1.jpg  (wide banner)   fun-2.jpg  fun-3.jpg
    next-1.jpg
  jpg, jpeg, png, webp and avif all work.

  alt is the description read aloud by screen readers. Leave it as '' for a purely decorative picture.
*/

/*
  Illustrations: while this is true, any slot without a photo shows its illustration.
  Set it to false to hide every empty slot instead.
*/
export const showPlaceholders = true;

/*
  Real photos: while this is false, the site always shows the illustrations, even if photo files are
  sitting in src/assets/photos. Set it to true only if you want your own photos to replace them.
*/
export const useRealPhotos = false;

export const photoInfo = {
  hero: { alt: '' },
  'dream-1': { alt: 'A graduation cap floating above a stack of books' },
  'dream-2': { alt: 'A paper plane flying over the clouds, leaving a dotted trail' },
  'dream-3': { alt: 'A globe with an orbit ring and a location pin' },
  'business-1': { alt: 'A market stall with a striped awning and string lights' },
  'business-2': { alt: 'A steaming cup next to a bowl of fresh fruit' },
  'business-3': { alt: 'A rising bar chart with a small plant growing from the tallest bar' },
  'next-1': { alt: 'The sun rising over layered hills with a winding path' },
};
