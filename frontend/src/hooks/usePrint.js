import { useCallback } from "react";
import { printService } from "../services/printService";

const usePrint = () => {
  const printKitchenOrder = useCallback(async (order, isUpdate = false) => {
    try {
      await printService.printKitchenOrder(order, isUpdate);
      return { success: true };
    } catch (error) {
      console.error("Print error:", error);
      return { success: false, error: error.message };
    }
  }, []);

  const printBill = useCallback(async (order) => {
    try {
      const billData = await printService.printBill(order);
      return { success: true, data: billData };
    } catch (error) {
      console.error("Bill print error:", error);
      return { success: false, error: error.message };
    }
  }, []);

  return { printKitchenOrder, printBill };
};

export { usePrint };
