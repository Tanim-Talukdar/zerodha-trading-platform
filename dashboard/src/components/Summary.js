import React from "react";

const Summary = () => {
  return (
    <>
      <div className="mb-3">
        <h6>Hi, User!</h6>
        <hr />
      </div>

      <div className="mb-4">
        <span>
          <p className="mb-2">Equity</p>
        </span>

        <div className="d-flex justify-content-between align-items-center mb-2">
          <div>
            <h3>3.74k</h3>
            <p className="mb-0">Margin available</p>
          </div>
          <div>
            <p className="mb-1">
              Margins used <span>0</span>
            </p>
            <p className="mb-0">
              Opening balance <span>3.74k</span>
            </p>
          </div>
        </div>
        <hr />
      </div>

      <div>
        <span>
          <p className="mb-2">Holdings (13)</p>
        </span>

        <div className="d-flex justify-content-between align-items-center mb-2">
          <div>
            <h3 className="text-success">
              1.55k <small className="text-success">+5.20%</small>
            </h3>
            <p className="mb-0">P&L</p>
          </div>
          <div>
            <p className="mb-1">
              Current Value <span>31.43k</span>
            </p>
            <p className="mb-0">
              Investment <span>29.88k</span>
            </p>
          </div>
        </div>
        <hr />
      </div>
    </>
  );
};

export default Summary;
