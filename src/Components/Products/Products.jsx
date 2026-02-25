import { useContext } from "react";
import Clients from "../About/Clients";
import Add from "./Add";
import MoreWork from "./MoreWork";
import ProductBanner from "./ProductBanner";
import { AuthContext } from "../Providers/AuthProviders";

const Products = () => {
   const { user, logOut, isAdmin } = useContext(AuthContext);
    return (
        <div>
            <ProductBanner></ProductBanner>
            <MoreWork></MoreWork>
            {
                isAdmin &&
                <Add></Add>
            }
            <Clients></Clients>
        </div>
    );
};

export default Products;