import { CartPlusIcon } from '@/assets/icons/index';

import CallCenterPersona from '@/pages/dashboard/home/call-center';
import InventoryPersona from '@/pages/dashboard/home/inventory';
import ItTeamPersona from '@/pages/dashboard/home/it-team';
import PlanningPersona from '@/pages/dashboard/home/planning';
import CreditPersona from '@/pages/dashboard/home/credit';
import InsideSalesPersona from '@/pages/dashboard/home/inside-sales';
import { useAuthStore } from '@glen-raven/shared';

const Home = () => {
  const authUser = useAuthStore(state => state.user);

  // Map user roles to their corresponding persona components
  const getPersonaComponent = () => {
    switch (authUser?.role) {
      case 'call-center':
        return <CallCenterPersona />;
      case 'inventory-control':
        return <InventoryPersona />;
      case 'it-team':
        return <ItTeamPersona />;
      case 'planning':
        return <PlanningPersona />;
      case 'credit-control':
        return <CreditPersona />;
      case 'inside-sales':
        return <InsideSalesPersona />;
      default:
        return null;
    }
  };

  return (
    <>
      {/* Render persona based on user role */}
      {getPersonaComponent()}
    </>
  );
};

export default Home;
