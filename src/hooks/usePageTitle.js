import { useEffect } from "react";

// Меняет заголовок вкладки браузера
function usePageTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
export default usePageTitle;
