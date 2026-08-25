export interface Customer {
  id: string;
  name: string;
  contractType: string;
  relationshipManager: string;
  vpnaRcm: string;
  ytdSales: string;
  mappedSites: number;
  locations: number;
  nationalId: string;
}

export const customerCatalog: Record<string, Customer> = {
  CK220417: {
    id: 'CK220417',
    name: 'Copper Kettle Diners',
    contractType: 'Contract',
    relationshipManager: 'Rachel Ortiz',
    vpnaRcm: 'D. Singh — RCM Midwest',
    ytdSales: '$1.1M',
    mappedSites: 3,
    locations: 9,
    nationalId: 'CK22',
  },
};
