import { useMemo } from 'react';
import PageHeader from '../../../components/PageHeader';
import PageVisual from '../../../components/PageVisual';
import PageFillerExtra from '../../../components/PageFillerExtra';
import { emergencyContacts } from '../data/emergencyContacts';
import { goBagItems } from '../data/goBagItems';
import { familyPlanDefaults } from '../data/familyPlanDefaults';
import { communityResources } from '../data/communityResources';
import { safetyTips } from '../data/safetyTips';
import useChecklist from '../hooks/useChecklist';
import useLocalStorage from '../hooks/useLocalStorage';
import ToolkitSection from '../components/ToolkitSection';
import ContactList from '../components/ContactList';
import GoBagChecklist from '../components/GoBagChecklist';
import FamilyPlan from '../components/FamilyPlan';
import ResourceList from '../components/ResourceList';
import SafetyTip from '../components/SafetyTip';
import ToolkitProgress from '../components/ToolkitProgress';
import '../styles/safety-toolkit.css';

const pageDetails = {
  contacts: { title: 'Quick call', description: 'Keep emergency telephone numbers within reach when you need help quickly.', eyebrow: 'QUICK CALL', heading: 'Emergency contacts' },
  resources: { title: 'Community resources', description: 'Find local support, relief, and safety resources for your community.', eyebrow: 'USEFUL LINKS', heading: 'Community resources' },
  'go-bag': { title: 'Go-bag checklist', description: 'Prepare the essentials you may need if you have to leave at short notice.', eyebrow: 'PREPARE', heading: 'Go-bag checklist' },
  'family-plan': { title: 'Family emergency plan', description: 'Save the meeting points and contact information your family needs during an emergency.', eyebrow: 'PLAN', heading: 'Family emergency plan' },
};

export default function SafetyToolkitResource({ resource }) {
  const detail = pageDetails[resource];
  const bag = useChecklist('hazard_go_bag');
  const [plan, setPlan] = useLocalStorage('hazard_family_plan', familyPlanDefaults);
  const tip = useMemo(() => safetyTips[new Date().getDate() % safetyTips.length], []);
  const content = {
    contacts: <ContactList contacts={emergencyContacts} />,
    resources: <ResourceList resources={communityResources} />,
    'go-bag': <GoBagChecklist items={goBagItems} {...bag} />,
    'family-plan': <FamilyPlan plan={plan} setPlan={setPlan} />,
  }[resource];
  const action = resource === 'go-bag' ? <ToolkitProgress completed={bag.checked.length} total={goBagItems.length} /> : null;

  return <><PageHeader title={detail.title} />{(resource === 'go-bag' || resource === 'family-plan') && <PageVisual page={resource} label={resource === 'go-bag' ? 'Pack for the first 72 hours' : 'Make a plan everyone can follow'} />}<p className="page-description">{detail.description}</p><div className="toolkit-layout"><div className="toolkit-main"><ToolkitSection eyebrow={detail.eyebrow} title={detail.heading} action={action}>{content}</ToolkitSection></div><aside className="toolkit-aside"><SafetyTip tip={tip} /></aside></div><PageFillerExtra type={resource} /></>;
}

