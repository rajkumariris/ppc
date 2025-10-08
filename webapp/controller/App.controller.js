sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("ats.controller.App", {
      onInit() {
          // Initialize the router
          this.getOwnerComponent().getRouter().initialize();
      }
  });
});