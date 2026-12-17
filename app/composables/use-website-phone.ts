import { getPhoneHref } from "~/data/routes";
import {
  resolveForwardingPhone,
  type WebsitePhone,
} from "~/utils/forwarding-phone";

export function useWebsitePhone() {
  const siteCopy = useSiteCopy();
  const route = useRoute();
  const contact = computed(() => siteCopy.value.site.contact);
  const forwarded = useState<WebsitePhone | null>(
    "website-forwarding-phone",
    () => null
  );
  const phone = computed(() =>
    !route.path.startsWith("/start/") && forwarded.value
      ? forwarded.value
      : {
          display: contact.value.phoneDisplay,
          href: getPhoneHref(contact.value.phoneHref),
        }
  );

  function setForwardingPhone(formattedNumber: string, mobileNumber: string) {
    forwarded.value = resolveForwardingPhone(formattedNumber, mobileNumber);
  }

  function callLabel(label: string) {
    return label.replace(contact.value.phoneDisplay, phone.value.display);
  }

  return { phone, setForwardingPhone, callLabel };
}
