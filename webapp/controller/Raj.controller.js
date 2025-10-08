sap.ui.define([
 "sap/ui/core/mvc/Controller"
],(Controller) =>{
    "use strict";
    return Controller.extend("ats.controller.Raj",{
        onInit(){
            this.byId("headerFrag--myHeader").addStyleClass("myHeader1");
            console.log("hello");
             this.oRouter = this.getOwnerComponent().getRouter();
        },
        onNavPress: function(){
            console.log("pressed");
        },
        onMenuSelect: function(oEvent){

            console.log(oEvent);
            
            let sKey = oEvent.getParameter("item").getKey();
            switch(sKey){
                case "dashboard":
                    this.oRouter.navTo("Dashboard");
                    break;
                case "assets":
                    this.oRouter.navTo("Assets");
                    break;
                case "maintenance":
                    this.oRouter.navTo("Maintenance");
                    break;
                case "reportsheet":
                    this.oRouter.navTo("ReportSheet");
                    break;
                case "uploadimage":
                    this.oRouter.navTo("UploadImage");
                    break;
                

            }
        }
        
    })
})