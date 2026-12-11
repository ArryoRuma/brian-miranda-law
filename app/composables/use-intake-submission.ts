import { reactive, ref } from "vue";

export function useIntakeSubmission(
  request: typeof $fetch,
  trackConversion: () => void
) {
  const form = reactive({
    name: "",
    contact: "",
    preferredChannel: "Email",
    message: "",
    website: "",
  });
  const timingToken = ref("");
  const status = ref<"idle" | "sending" | "success" | "error">("idle");

  async function refreshTimingToken() {
    const response = await request<{ token: string }>("/api/intake-token");
    timingToken.value = response.token;
  }

  async function submit() {
    if (status.value === "sending") return;
    status.value = "sending";

    try {
      const response = await request<{ accepted?: boolean }>("/api/intake", {
        method: "POST",
        body: { ...form, timingToken: timingToken.value },
      });
      if (response?.accepted !== true) {
        status.value = "error";
        return;
      }
    } catch {
      status.value = "error";
      return;
    }

    status.value = "success";
    form.name = "";
    form.contact = "";
    form.message = "";
    form.website = "";
    refreshTimingToken().catch(() => {
      timingToken.value = "";
    });

    try {
      trackConversion();
    } catch {
      // Analytics must not change the outcome of an accepted inquiry.
    }
  }

  return { form, status, refreshTimingToken, submit };
}
