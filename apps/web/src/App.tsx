import { useState } from "react";

// Testing shared package imports
import { APP_CONFIG, ROUTES } from "@glen-raven/shared/constants";
import { formatDate, formatCurrency } from "@glen-raven/shared/utils";
import { colors } from "@glen-raven/ui/themes";
import {
    DashboardIcon,
    CartIcon,
    UserIcon,
    DeliveryReturnIcon,
    WarehouseIcon,
    DollarFileIcon,
    BoxSearchIcon,
    MultiBoxIcon,
    InvoiceIcon,
    MultipleTickBoxIcon,
    TruckIcon,
    ChevronDownIcon,
    ChevronRightIcon,
    ChevronLeftIcon,
    ChevronUpIcon,
    SearchIcon,
    CartPlusIcon,
    OrderDocumentIcon,
    UserPlusIcon,
    UserSearchIcon,
    OutboundIcon,
    DeliveryTruckIcon,
    PipelineIcon,
    ArrowOutwardIcon,
    RefreshIcon,
    PaperPlaneIcon,
    SettingsIcon,
    UploadArrowIcon,
    CrossIcon,
    TrashIcon,
    XIcon,
    ArrowDownIcon,
    CheckIcon,
    // BuildingIcon
    PlusIcon,
    MapPinnedIcon,
    UserRoundBoxIcon,
    ArrowDownMiniIcon,
    PencilIcon,
    DollarIcon,
    GridIcon,
    Truck3Icon,
    DiscountIcon,
    ListGridIcon,
    Trash2Icon,
    LandmarkIcon,
    WalletIcon,
    CreditCardIcon


} from "@/assets/icons/index";

const icons = [
    { name: "DashboardIcon", icon: DashboardIcon },
    { name: "CartIcon", icon: CartIcon },
    { name: "UserIcon", icon: UserIcon },
    { name: "DeliveryReturnIcon", icon: DeliveryReturnIcon },
    { name: "WarehouseIcon", icon: WarehouseIcon },
    { name: "DollarFileIcon", icon: DollarFileIcon },
    { name: "BoxSearchIcon", icon: BoxSearchIcon },
    { name: "MultiBoxIcon", icon: MultiBoxIcon },
    { name: "InvoiceIcon", icon: InvoiceIcon },
    { name: "MultipleTickBoxIcon", icon: MultipleTickBoxIcon },
    { name: "TruckIcon", icon: TruckIcon },
    { name: "ChevronDownIcon", icon: ChevronDownIcon },
    { name: "ChevronUpIcon", icon: ChevronUpIcon },
    { name: "ChevronRightIcon", icon: ChevronRightIcon },
    { name: "ChevronLeftIcon", icon: ChevronLeftIcon },
    { name: "SearchIcon", icon: SearchIcon },
    { name: "CartPlusIcon", icon: CartPlusIcon },
    { name: "OrderDocumentIcon", icon: OrderDocumentIcon },
    { name: "UserPlusIcon", icon: UserPlusIcon },
    { name: "UserSearchIcon", icon: UserSearchIcon },
    { name: "OutboundIcon", icon: OutboundIcon },
    { name: "DeliveryTruckIcon", icon: DeliveryTruckIcon },
    { name: "PipelineIcon", icon: PipelineIcon },
    { name: "ArrowOutwardIcon", icon: ArrowOutwardIcon },
    { name: "RefreshIcon", icon: RefreshIcon },
    { name: "PaperPlaneIcon", icon: PaperPlaneIcon },
    { name: "SettingsIcon", icon: SettingsIcon },
    { name: "UploadArrowIcon", icon: UploadArrowIcon },
    { name: 'CrossIcon', icon: CrossIcon },
    { name: 'TrashIcon', icon: TrashIcon },
    { name: 'XIcon', icon: XIcon },
    { name: 'ArrowDownIcon', icon: ArrowDownIcon },
    // { name: 'BuildingIcon', icon: BuildingIcon },
    { name: "CheckIcon", icon: CheckIcon },
    { name: "PlusIcon", icon: PlusIcon },
    { name: "MapPinnedIcon", icon: MapPinnedIcon },
    { name: "UserRoundBoxIcon", icon: UserRoundBoxIcon },
    { name: "ArrowDownMiniIcon", icon: ArrowDownMiniIcon },
    { name: "PencilIcon", icon: PencilIcon },
    { name: "DiscountIcon", icon: DiscountIcon },
    { name: "DollarIcon", icon: DollarIcon },
    { name: "GridIcon", icon: GridIcon },
    { name: "Truck3Icon", icon: Truck3Icon },
    { name: "ListGridIcon", icon: ListGridIcon },
    { name: "Trash2Icon", icon: Trash2Icon },
    { name: "LandmarkIcon", icon: LandmarkIcon },
    { name: "WalletIcon", icon: WalletIcon },
    { name: "CreditCardIcon", icon: CreditCardIcon },

];


function App() {
    const [count, setCount] = useState(0);

    return (
        <>
            <div
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Inter, system-ui, sans-serif",
                    backgroundColor: "#f9fafb",
                    padding: "2rem",
                }}
            >
                <div>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "1rem",
                            marginBottom: "1rem",
                        }}
                    >
                        <h1
                            style={{
                                fontSize: "2.5rem",
                                fontWeight: "bold",
                                color: colors.tertiary.DEFAULT,
                                margin: 0,
                            }}
                        >
                            {APP_CONFIG.APP_NAME}
                        </h1>
                    </div>

                    <p style={{ color: "#6b7280", marginBottom: "2rem" }}>
                        Monorepo Web App is running! 🎉
                    </p>

                    <div
                        style={{
                            backgroundColor: "white",
                            padding: "2rem",
                            borderRadius: "12px",
                            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                            textAlign: "center",
                            maxWidth: "400px",
                            width: "100%",
                        }}
                    >
                        <h2 style={{ marginBottom: "1rem", color: "#1f2937" }}>
                            Shared Package Test
                        </h2>

                        <p style={{ color: "#6b7280", marginBottom: "0.5rem" }}>
                            <strong>Date:</strong> {formatDate(new Date())}
                        </p>

                        <p style={{ color: "#6b7280", marginBottom: "0.5rem" }}>
                            <strong>Currency:</strong> {formatCurrency(1234.56)}
                        </p>

                        <p style={{ color: "#6b7280", marginBottom: "1.5rem" }}>
                            <strong>Login Route:</strong> {ROUTES.LOGIN}
                        </p>

                        <button
                            onClick={() => setCount((c) => c + 1)}
                            style={{
                                backgroundColor: colors.tertiary.DEFAULT,
                                color: "white",
                                border: "none",
                                padding: "0.75rem 1.5rem",
                                borderRadius: "8px",
                                fontSize: "1rem",
                                fontWeight: "600",
                                cursor: "pointer",
                            }}
                        >
                            Count: {count}
                        </button>
                    </div>

                    <p
                        style={{
                            marginTop: "2rem",
                            color: "#9ca3af",
                            fontSize: "0.875rem",
                        }}
                    >
                        v{APP_CONFIG.VERSION}
                    </p>
                </div>

                {/* ICONS */}
                <div style={{ marginTop: "2rem" }}>
                    <h3 style={{ color: "#1f2937", marginBottom: "1rem" }}>
                        Icon Gallery
                    </h3>
                    <ul
                        style={{
                            listStyle: "none",
                            padding: 0,
                            display: "flex",
                            gap: "1rem",
                            flexWrap: "wrap",
                        }}
                    >
                        {icons.map(({ name, icon: Icon }) => (
                            <li
                                key={name}
                                style={{
                                    backgroundColor: "white",
                                    padding: "1.5rem",
                                    borderRadius: "8px",
                                    boxShadow: "0 2px 4px rgb(0 0 0 / 0.1)",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                    minWidth: "120px",
                                }}
                            >
                                <Icon
                                    height={24}
                                    width={24}
                                    color={colors.tertiary.DEFAULT}
                                />
                                <span
                                    style={{
                                        color: "#6b7280",
                                        fontSize: "0.875rem",
                                    }}
                                >
                                    {name}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    );
}

export default App;
