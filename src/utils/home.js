import { BiShoppingBag } from "react-icons/bi";
import { HiDocumentText, HiLocationMarker, HiUsers } from "react-icons/hi";

const generateSummaries = ({
  productsLength = 0,
  usersLength = 0,
  ticketsLength = 0,
  citiesLength = 0,
}) => {
  return [
    {
      id: 1,
      title: "تعداد محصولات",
      value: productsLength,
      Icon: BiShoppingBag,
    },
    {
      id: 2,
      title: "تعداد کاربران",
      value: usersLength,
      Icon: HiUsers,
    },
    {
      id: 3,
      title: "تعداد تیکت‌ها",
      value: ticketsLength,
      Icon: HiDocumentText,
    },
    {
      id: 4,
      title: "شهرهای کاربران",
      value: citiesLength,
      Icon: HiLocationMarker,
    },
  ];
};

export { generateSummaries };
