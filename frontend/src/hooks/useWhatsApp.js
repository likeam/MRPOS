import { useCallback } from "react";
import { whatsappService } from "../services/whatsappService";

const useWhatsApp = () => {
  const sendMessage = useCallback(async (phone, message) => {
    try {
      const result = await whatsappService.sendMessage(phone, message);
      return result;
    } catch (error) {
      console.error("WhatsApp error:", error);
      return { success: false, error: error.message };
    }
  }, []);

  const sendBill = useCallback(async (order) => {
    try {
      const result = await whatsappService.sendBill(order);
      return result;
    } catch (error) {
      console.error("WhatsApp bill error:", error);
      return { success: false, error: error.message };
    }
  }, []);

  return { sendMessage, sendBill };
};

export default useWhatsApp;
