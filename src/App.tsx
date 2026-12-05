/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AppProvider } from "./context/AppContext";
import { PhoneContainer } from "./components/PhoneContainer";

export default function App() {
  return (
    <AppProvider>
      <PhoneContainer />
    </AppProvider>
  );
}
