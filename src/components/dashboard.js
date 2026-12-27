window.BankDashboard={money:n=>'BDT '+Number(n||0).toLocaleString('en-IN'),async load(){return window.BankApi.request('me');},async summary(){return window.BankApi.request('summary');}};

