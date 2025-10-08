sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
   "use strict";
   return Controller.extend("ats.controller.Dashboard", {
    onInit() {
        var oUserModel = new sap.ui.model.json.JSONModel({role:"SUPER"});
        this.getView().setModel(oUserModel, "user");


        // var sUserRole = 'SUPER'

        // if(sUserRole!='SUPER'){
        //     this.byId('rolemanagement').setVisible(false)
        //     this.byId('systemconfig').setVisible(false)
        // }
    },
    
    onDealCaptureTilePress() {
        // Navigate to Deal Capture view
        this.getOwnerComponent().getRouter().navTo("DealCapture");
    }
   });
});