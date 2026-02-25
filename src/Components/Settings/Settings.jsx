import AddManagement from "./AddManagement";
import AddProduct from "./AddProduct";


const Settings = () => {
    return (
        <div>
            <AddProduct></AddProduct>

            <div className="mt-24">
            <AddManagement></AddManagement>
            </div>
            {/* <PasswordSet></PasswordSet> */}
        </div>
    );
};

export default Settings;