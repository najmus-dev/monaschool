export const OPEN_SITE_MENU_EVENT = "reib:open-site-menu";

export type OpenSiteMenuDetail = {
  key?: string;
};

export function openSiteMenu(key?: string) {
  window.dispatchEvent(
    new CustomEvent<OpenSiteMenuDetail>(OPEN_SITE_MENU_EVENT, {
      detail: { key },
    }),
  );
}
