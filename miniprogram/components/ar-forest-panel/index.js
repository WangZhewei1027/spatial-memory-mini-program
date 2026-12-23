const emit = require("../../utils/ar-ui/action");
// The AR page lists the selected map's forests; choosing one opens the planting page.
Component({ properties: { active: Boolean, activities: Array }, methods: {
  onOpen(e) { emit(this, "forest", "open", { placementId: e.currentTarget.dataset.placement }); },
} });
