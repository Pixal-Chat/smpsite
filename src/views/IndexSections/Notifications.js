/*!

=========================================================
* BLK Design System React - v1.2.1
=========================================================

* Product Page: https://www.creative-tim.com/product/blk-design-system-react
* Copyright 2022 Creative Tim (https://www.creative-tim.com)
* Licensed under MIT (https://github.com/creativetimofficial/blk-design-system-react/blob/main/LICENSE.md)

* Coded by Creative Tim

=========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

*/
import React from "react";
// reactstrap components
import { UncontrolledAlert, Container } from "reactstrap";

export default function Notifications() {
  return (
    <div className="section section-notifications" id="notifications">
      <Container>
        <div className="space" />
        <h3>Notifications</h3>
        <UncontrolledAlert className="alert-with-icon" color="primary">
          <span>
            <b>           mc.roboteam.in </b>
            A completely survival server with al the best plugins!
          </span>
        </UncontrolledAlert>
        <UncontrolledAlert className="alert-with-icon" color="primary">
          <span data-notify="icon" className="tim-icons icon-coins" />
          <span>
            <b>           events.roboteam.in </b>
            The best deal! Win against 1000 members to get a free discord nitro and the top ranks in our server.
          </span>
        </UncontrolledAlert>
      </Container>
    </div>
  );
}
