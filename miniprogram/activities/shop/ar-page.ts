import type { ActivityArPage } from "../registry";
import type { ActivityPlacement } from "../../utils/activity-state";

const shopData = {
  showShopPanel: false,
  shopNavigation: { visible: false, title: "", distance: "", angle: 0 },
  shopReward: { visible: false, title: "", image: "" },
};

/** Shop state survives panel switches; each presentation registers its own shell slot. */
function registerShop(page: any, registry: Parameters<ActivityArPage["register"]>[1]) {
  const shop = registry.register({ id: "shop", slot: "bottom", order: 30,
    navigation: { label: "打卡", icon: "circle-check-big" }, autoExpand: false,
    onActivate() {
      if (page.data.showShopPanel) page.selectComponent("#shop-checkin")?.loadProgress?.();
      else page.setData({ showShopPanel: true });
    },
    actions: {
      target: ({ shop }: any) => {
        page.selectComponent("#main-frame")?.setNavigationTarget(shop);
        if (!shop) page.setData({ shopNavigation: shopData.shopNavigation });
      },
      compass: (navigation: typeof shopData.shopNavigation) => page.setData({ shopNavigation: navigation }),
      reward: (reward: typeof shopData.shopReward) => page.setData({ shopReward: reward }),
      closeReward: () => page.selectComponent("#shop-checkin")?.closeCheckinModal(),
      saveReward: () => page.selectComponent("#shop-checkin")?.saveCheckinImage(),
    } });
  const compass = registry.register({ id: "shop-compass", slot: "top-center", order: 20 });
  const overlays = registry.register({ id: "shop-overlays", slot: "overlay", order: 20 });
  return { sync() {
    const d = page.data;
    const enabled = d.mapConfigReady && d.shopCheckinEnabled;
    shop.update({ enabled }); compass.update({ enabled }); overlays.update({ enabled });
    if (!enabled && (d.showShopPanel || d.shopNavigation.visible || d.shopReward.visible)) page.setData({ ...shopData });
  } };
}

/** Check-in points: a list with progress, a compass to the chosen point and the reward. */
export const shopArPage: ActivityArPage = {
  data: { ...shopData, shopCheckinEnabled: false, shopActivities: [] as ActivityPlacement[] },
  apply: (_page, shopActivities) => ({ shopActivities, shopCheckinEnabled: shopActivities.length > 0 }),
  clear: () => ({ shopActivities: [], shopCheckinEnabled: false }),
  applied(page) {
    if (!page.data.shopActivities.length) page.selectComponent("#main-frame")?.setNavigationTarget(null);
  },
  register: registerShop,
  count: page => page.data.shopActivities.length,
};
