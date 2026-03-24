import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

const initialUploads = [
  {
    id: 'LC-88902',
    name: 'Ektorp Sofa, Velvet',
    owner: 'Sarah Jenkins',
    type: 'Resale',
    status: 'Pending Approval',
    statusColor: 'bg-orange-500',
    typeColor: 'bg-blue-50 text-blue-600',
    value: '$450.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAztaZVPV8-uG4ieV8CKu3eiXZZbQjAr-6brcN2-bYPAnK_PZCmsioGAfi2h0UrS7_NvwZldNVew-830bNlC232ugHFHJKxJYS_2yy8iXKbmK0iqLrDviOFvyONyfrAs7omgtAnEetcXl-5jyqRnEqOGqkS8Of4CKpUUgGT4kALEwqcniOs6Wiev49ZD272UUfTXhINqRnBqAn5Q7587O88Vbz4YRqlm98fd3mk9W7Bqf3cT7s0allpo3xXhPtOM9_u7IypwMcKDkyT'
  },
  {
    id: 'LC-88901',
    name: 'Mid-Century Chair (x4)',
    owner: 'TechCorp Inc.',
    type: 'Donate',
    status: 'Scheduled',
    statusColor: 'bg-blue-500',
    typeColor: 'bg-purple-50 text-purple-600',
    value: '--',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFbiMBKzONGyoy1xNykPI8l_JOXYoXAlcqc_AAALdYz_poMoc3eqeoU-jTqYhjssrHhcOGud-3w3JQh55RABPrZPqoiShUjLTdSvd5rmPnkc9JjlNjpB-R8dberFezjhzPRXclTN4XliuMmBNLsy3dVCiT-DKDnzBs_E5KrfXl5gAQD9P7G0dbmzSPI9JWo84IN9FjwVii-J4GG4QwXUE-Wc_8_QeqI2-gPgUCGdmoQgZ5XRVHiK7E4V6QfvyRh6TISlr-0cY-68th'
  },
  {
    id: 'LC-88899',
    name: 'Marble Coffee Table',
    owner: 'James Wilson',
    type: 'Resale',
    status: 'Listed',
    statusColor: 'bg-green-500',
    typeColor: 'bg-blue-50 text-blue-600',
    value: '$1,200.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOpLUryfOMMASum_eD4AgOL9ifU8nSMeTdixsGJozrpmk2kCiyUdIawcAtoCfMFQSYnvQQyM_v2WwlKwswV2Jvj_p1_6vLmh3b0TU0H7yLbL5py6qLkLriG-wP9mMLcObJq-jzgGznyTPmw7Vcr1ylPsP71Iyc4-ShFl9sXnuWJQpH71wXfw9Y_hJFm_nHgvB-AXeryHrRY5RYwAzNcnCd7xSV3uPELS0xkuT-GX_hxf-AO15jDwXM490zt8R160NWim_Yfxq7vJLN'
  }
];

export function AppProvider({ children }) {
  const [uploads, setUploads] = useState(initialUploads);

  const addUpload = (upload) => {
    const newUpload = {
      id: `LC-${Math.floor(88903 + Math.random() * 1000)}`,
      status: 'Pending Approval',
      statusColor: 'bg-orange-500',
      type: 'Resale',
      typeColor: 'bg-blue-50 text-blue-600',
      value: '--',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAztaZVPV8-uG4ieV8CKu3eiXZZbQjAr-6brcN2-bYPAnK_PZCmsioGAfi2h0UrS7_NvwZldNVew-830bNlC232ugHFHJKxJYS_2yy8iXKbmK0iqLrDviOFvyONyfrAs7omgtAnEetcXl-5jyqRnEqOGqkS8Of4CKpUUgGT4kALEwqcniOs6Wiev49ZD272UUfTXhINqRnBqAn5Q7587O88Vbz4YRqlm98fd3mk9W7Bqf3cT7s0allpo3xXhPtOM9_u7IypwMcKDkyT',
      ...upload
    };
    setUploads((prev) => [newUpload, ...prev]);
  };

  return (
    <AppContext.Provider value={{ uploads, addUpload }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
