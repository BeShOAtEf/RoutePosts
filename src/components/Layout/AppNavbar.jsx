import { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import { AuthContext } from "../../Context/AuthContext";

export default function AppNavbar() {
  const { token, userData, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <Navbar fluid rounded className="shadow">
      <NavbarBrand as={Link} to="/">
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
          Route Posts
        </span>
      </NavbarBrand>

      <div className="flex md:order-2 items-center gap-2">
        {token ? (
          <Dropdown
            arrowIcon={false}
            inline
            label={<Avatar alt="User" img={userData?.photo} rounded />}
          >
            <DropdownHeader>
              <span className="block text-sm">{userData?.name}</span>
              <span className="block truncate text-sm font-medium">{userData?.email}</span>
            </DropdownHeader>
            <DropdownItem as={Link} to="/profile">
              Profile
            </DropdownItem>
            <DropdownDivider />
            <DropdownItem onClick={handleLogout}>Sign out</DropdownItem>
          </Dropdown>
        ) : (
          <>
            <Link to="/login" className="text-sm font-medium text-cyan-700 hover:underline">
              Login
            </Link>
            <Link to="/register" className="text-sm font-medium text-cyan-700 hover:underline">
              Register
            </Link>
          </>
        )}
        {token && <NavbarToggle />}
      </div>

      {token && (
        <NavbarCollapse>
          <NavbarLink as={NavLink} to="/">
            Home
          </NavbarLink>
          <NavbarLink as={NavLink} to="/profile">
            Profile
          </NavbarLink>
        </NavbarCollapse>
      )}
    </Navbar>
  );
}
