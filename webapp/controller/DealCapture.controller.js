sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
   "use strict";
   return Controller.extend("ats.controller.DealCapture", {
    onInit() {
    //    var oModel = new sap.ui.model.odata.v2.ODataModel(
    //     "https://services.odata.org/v2/Northwind/Northwind.svc/"

    //    )
    //    this.getView().setModel(oModel);
    },



    onSearch : function(oEvent){
        debugger;
         var sQuery = oEvent.getParameters().selectionSet[1].mProperties.selectedKeys[0];
    var oTable = this.byId("table");
    debugger;
    var oBinding = oTable.getBinding("items");
    if(sQuery){
    var oFilter = new sap.ui.model.Filter("ProductName", sap.ui.model.FilterOperator.Contains, sQuery);
    oBinding.filter([oFilter]);
    }else{
    oBinding.filter([]);
    }
    

    },

    onToggleEdit: function(oEvent) {
        var oButton = oEvent.getSource();
        var oRow = oButton.getParent();
        var oInput = oRow.getCells()[0];
        var oInput1 = oRow.getCells()[1];
        var oInput2 = oRow.getCells()[2];
        
        // Toggle the editable property of the inputs
        var bEditable = oInput.getEditable();
        oInput.setEditable(!bEditable);
        oInput1.setEditable(!bEditable);
        oInput2.setEditable(!bEditable);

        // Change the button text based on the editable state
        if (bEditable) {
            oButton.setText("Edit");
        } else {
            oButton.setText("View");
        }
    },


   

  
 


        

  


    onValueHelpRequest: function(oEvent) {
        var oInput = oEvent.getSource();
        debugger;
        if (!this._oValueHelpDialog) {
            this._oValueHelpDialog = new sap.m.SelectDialog({
                title: "Select Customer ID",
                liveChange: function(oEvent) {
                    var sValue = oEvent.getParameter("value");
                    var oFilter = new sap.ui.model.Filter("CustomerID", sap.ui.model.FilterOperator.Contains, sValue);
                    oEvent.getSource().getBinding("items").filter([oFilter]);
                },
                confirm: function(oEvent) {
                    var oSelectedItem = oEvent.getParameter("selectedItem");
                    if (oSelectedItem) {
                        oInput.setValue(oSelectedItem.getTitle());
                    }
                },
                cancel: function() {}
            });

            this.getView().addDependent(this._oValueHelpDialog);
        }

        // Bind the dialog to the OData model
        this._oValueHelpDialog.bindAggregation("items", {
            path: "/Customers",
            template: new sap.m.StandardListItem({
                title: "{CustomerID}",
                description: "{CompanyName}"
            })
        });

        this._oValueHelpDialog.open();
    },
   });
});