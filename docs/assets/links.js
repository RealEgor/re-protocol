/* Insert your two LinkedIn addresses between the quotes. While a line is empty, its links stay hidden on the site.
   Вставьте два адреса LinkedIn между кавычками. Пока строка пустая, эти ссылки на сайте не показываются. */
var LINKS = {
  linkedin: "",      /* your profile / ваш профиль: https://www.linkedin.com/in/... */
  metaArticle: "https://www.linkedin.com/pulse/magic-prompting-spell-word-1-meta-information-egor-alimov-w16oc/"    /* the article about META-INFORMATION / статья про мета-информацию */
};
document.querySelectorAll("[data-link]").forEach(function (a) {
  var url = LINKS[a.getAttribute("data-link")];
  if (url) { a.href = url; a.hidden = false; }
});
