import { Avatar, Button, Menu, MenuItem } from "@mui/material";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { BiUser, BiShoppingBag, BiLogOut } from "react-icons/bi";
import Backdrop from "./Backdrop";
import { logoutUser } from "../store/actions";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

const UserMenu = ({user}) => {
    const id = React.useId();
  const buttonId = `${id}-button`;
  const menuId = `${id}-menu`;
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };


  const handleClose = () => {
    setAnchorEl(null);
  };

  const orderHandler = () => {
    handleClose();
  }

  const logoutHandler = () => {
    dispatch(logoutUser(navigate, toast));
  }

  return (
    <div>
      <div
        id={buttonId}
        className="sm:ml-6 mt-2 sm:mt-0 cursor-pointer transition-colors rounded-lg p-2 w-fit"
        onClick={handleClick}
      >
        <Avatar />
      </div>
      <Menu
        sx={{ width: "400px" }}
        id={menuId}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            'aria-labelledby': buttonId,
            sx: {
              width: "160px",
            },
          },
        }}
      >
        <Link to="/profile" style={{ textDecoration: "none", color: "inherit" }}>
          <MenuItem onClick={handleClose}> <BiUser size={25} /><span className="ml-2">{user?.username}</span></MenuItem>
        </Link>
        <Link to="/profile/orders" style={{ textDecoration: "none", color: "inherit" }}>
          <MenuItem onClick={orderHandler}> <BiShoppingBag size={25} /><span className="ml-2">Orders</span></MenuItem>
        </Link>
        
          <MenuItem onClick={logoutHandler}> <BiLogOut size={25} /><span className="ml-2">Logout</span></MenuItem>

      </Menu>

      { open && <Backdrop />}
    </div>
  );
}

export default UserMenu;