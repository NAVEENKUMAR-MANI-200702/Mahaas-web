import React from 'react';
import { observer } from "mobx-react-lite";
import RegisterRouting from 'Routes/RegisterRouting';

const RegisterModule = observer(() => {
  return <RegisterRouting />;
});

export default RegisterModule;
export { RegisterModule };
