export type NotificationItem = {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read?: boolean;
};

export const notificationsMock: NotificationItem[] = [
  {
    id: "n1",
    title: "Limited-time offer",
    message: "Save 25% on stays in Dubai this month.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  },
  {
    id: "n2",
    title: "Price dropped",
    message: "Your favorite hotel reduced prices for your dates.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    read: true,
  },
  {
    id: "n3",
    title: "New destination",
    message: "Explore newly added resorts in Maldives.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
];


