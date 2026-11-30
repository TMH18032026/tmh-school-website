// Turns a file in the public/ folder into a URL that works both locally and on
// GitHub Pages (where the site lives at https://USER.github.io/REPO-NAME/).
//   asset('/school/school-1.jpg')  ->  '/school/school-1.jpg'            (local)
//                                  ->  '/REPO-NAME/school/school-1.jpg'   (GitHub Pages)
export const asset = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\/+/, '')}`
