export const initialDevices = [
  { id: 'SW-1001', model: 'Cisco 3850', physical: 'Rack 1 - Slot A', config: 'Config-A', status: 'Up' },
  { id: 'SW-1002', model: 'Cisco 3850', physical: 'Rack 1 - Slot B', config: 'Config-A', status: 'Down' },
  { id: 'SW-2001', model: 'Arista 7050', physical: 'Rack 2 - Slot A', config: 'Config-B', status: 'Up' },
  { id: 'SW-3001', model: 'Juniper EX4300', physical: 'Rack 2 - Slot B', config: 'Config-C', status: 'Maintenance' },
  { id: 'SW-2002', model: 'Arista 7050', physical: 'Rack 3 - Slot A', config: 'Config-B', status: 'Up' },
  { id: 'SW-1003', model: 'Cisco 3850', physical: 'Rack 3 - Slot B', config: 'Config-A', status: 'Up' },
  { id: 'SW-4001', model: 'Cisco 9300', physical: 'Rack 4 - Slot A', config: 'Config-D', status: 'Up' },
  { id: 'SW-4002', model: 'Cisco 9300', physical: 'Rack 4 - Slot B', config: 'Config-D', status: 'Down' },
  { id: 'SW-2003', model: 'Arista 7280', physical: 'Rack 5 - Slot A', config: 'Config-B', status: 'Up' },
  { id: 'SW-2004', model: 'Arista 7280', physical: 'Rack 5 - Slot B', config: 'Config-B', status: 'Maintenance' },
  { id: 'SW-3002', model: 'Juniper EX4300', physical: 'Rack 6 - Slot A', config: 'Config-C', status: 'Up' },
  { id: 'SW-3003', model: 'Juniper QFX5100', physical: 'Rack 6 - Slot B', config: 'Config-E', status: 'Up' },
  { id: 'SW-5001', model: 'HPE Aruba 2930', physical: 'Rack 7 - Slot A', config: 'Config-F', status: 'Down' },
  { id: 'SW-5002', model: 'HPE Aruba 2930', physical: 'Rack 7 - Slot B', config: 'Config-F', status: 'Up' },
  { id: 'SW-6001', model: 'Dell N3000', physical: 'Rack 8 - Slot A', config: 'Config-G', status: 'Up' },
  { id: 'SW-6002', model: 'Dell N3000', physical: 'Rack 8 - Slot B', config: 'Config-G', status: 'Maintenance' },
  { id: 'SW-1004', model: 'Cisco 3850', physical: 'Rack 9 - Slot A', config: 'Config-A', status: 'Up' },
  { id: 'SW-1005', model: 'Cisco 3850', physical: 'Rack 9 - Slot B', config: 'Config-A', status: 'Up' },
  { id: 'SW-4003', model: 'Cisco 9300', physical: 'Rack 10 - Slot A', config: 'Config-D', status: 'Down' },
  { id: 'SW-4004', model: 'Cisco 9300', physical: 'Rack 10 - Slot B', config: 'Config-D', status: 'Up' },
  { id: 'SW-2005', model: 'Arista 7050', physical: 'Rack 11 - Slot A', config: 'Config-B', status: 'Up' },
  { id: 'SW-2006', model: 'Arista 7050', physical: 'Rack 11 - Slot B', config: 'Config-B', status: 'Up' },
  { id: 'SW-3004', model: 'Juniper QFX5100', physical: 'Rack 12 - Slot A', config: 'Config-E', status: 'Maintenance' },
  { id: 'SW-3005', model: 'Juniper EX4300', physical: 'Rack 12 - Slot B', config: 'Config-C', status: 'Down' },
  { id: 'SW-5003', model: 'HPE Aruba 2930', physical: 'Rack 13 - Slot A', config: 'Config-F', status: 'Up' },
  { id: 'SW-6003', model: 'Dell N3000', physical: 'Rack 13 - Slot B', config: 'Config-G', status: 'Up' },
  { id: 'SW-1006', model: 'Cisco 3850', physical: 'Rack 14 - Slot A', config: 'Config-A', status: 'Down' },
  { id: 'SW-2007', model: 'Arista 7280', physical: 'Rack 14 - Slot B', config: 'Config-B', status: 'Up' },
  { id: 'SW-4005', model: 'Cisco 9300', physical: 'Rack 15 - Slot A', config: 'Config-D', status: 'Up' },
  { id: 'SW-6004', model: 'Dell N3000', physical: 'Rack 15 - Slot B', config: 'Config-G', status: 'Maintenance' },
];

export const STATUS_OPTIONS = ['Online', 'Offline', 'Maintenance'];

export const STATUS_FILTER_OPTIONS = ['All', 'Online', 'Offline', 'Maintenance'];

export const ALPHABETICAL_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'asc', label: 'A → Z' },
  { value: 'desc', label: 'Z → A' },
];

export const PAGE_SIZE_OPTIONS = [
  { value: '5', label: '5' },
  { value: '10', label: '10' },
  { value: '15', label: '15' },
  { value: '25', label: '25' },
  { value: 'all', label: 'All' },
];