import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { Story } from "./components/Story";
import { Expertise } from "./components/Expertise";
import { Projects } from "./components/Projects";
import { Factory } from "./components/Factory";
import { Contact } from "./components/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "story", Component: Story },
      { path: "expertise", Component: Expertise },
      { path: "projects", Component: Projects },
      { path: "factory", Component: Factory },
      { path: "contact", Component: Contact },
    ],
  },
]);
