import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import {
  IconButton,
  Navbar as MTNavbar,
  Typography,
} from "@material-tailwind/react";
import React from "react";
import { Link } from "react-router-dom";

export function Navbar({ routes }) {
  const [openNav, setOpenNav] = React.useState(false);

  React.useEffect(() => {
    window.addEventListener(
      "resize",
      () => window.innerWidth >= 960 && setOpenNav(false)
    );
  }, []);

  const navList = (
    <ul className="mb-4 mt-2 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6">
      {routes.map(({ name, path }) => (
        <Typography
          key={name}
          as="li"
          variant="small"
          color="white"
          className="capitalize"
        >
          {path.startsWith("http") ? (
            <a
              href={path}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 p-1 font-normal hover:text-blue-300 transition-colors"
            >
              {name}
            </a>
          ) : (
            <Link
              to={path}
              className="flex items-center gap-1 p-1 font-normal hover:text-blue-300 transition-colors"
            >
              {name}
            </Link>
          )}
        </Typography>
      ))}
    </ul>
  );

  return (
    <MTNavbar className="bg-gradient-to-r from-blue-900 to-blue-800 p-3">
      <div className="container mx-auto flex items-center justify-between text-white">
        <Link to="/">
          <Typography
            variant="h5"
            className="mr-4 ml-2 cursor-pointer py-1.5 font-bold"
          >
            Train Tracker
          </Typography>
        </Link>
        <div className="hidden lg:block">{navList}</div>
        <IconButton
          variant="text"
          className="ml-auto h-6 w-6 text-white hover:bg-blue-800 focus:bg-blue-800 active:bg-blue-800 lg:hidden"
          ripple={false}
          onClick={() => setOpenNav(!openNav)}
        >
          {openNav ? (
            <XMarkIcon className="h-6 w-6" strokeWidth={2} />
          ) : (
            <Bars3Icon className="h-6 w-6" strokeWidth={2} />
          )}
        </IconButton>
      </div>
      {openNav && (
        <div className="container mx-auto mt-2 rounded-lg bg-blue-800 p-4">
          {navList}
        </div>
      )}
    </MTNavbar>
  );
}
