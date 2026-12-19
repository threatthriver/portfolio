export interface NavigationItem {
  to: "/" | "/projects" | "/articles" | "/learn" | "/contact";
  label: string;
  index: string;
  exact: boolean;
  prominent: boolean;
}

export const navigation: readonly NavigationItem[] = [
  {
    to: "/",
    label: "Home",
    index: "01",
    exact: true,
    prominent: false,
  },
  {
    to: "/projects",
    label: "Work",
    index: "02",
    exact: false,
    prominent: false,
  },
  {
    to: "/articles",
    label: "Articles",
    index: "03",
    exact: false,
    prominent: false,
  },
  {
    to: "/contact",
    label: "Contact",
    index: "04",
    exact: false,
    prominent: true,
  },
];
