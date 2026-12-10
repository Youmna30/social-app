"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.INotificationType = void 0;
var INotificationType;
(function (INotificationType) {
    INotificationType["LIKE"] = "like";
    INotificationType["COMMENT"] = "comment";
    INotificationType["REPLY"] = "reply";
    INotificationType["FOLLOW_REQUEST"] = "followRequest";
    INotificationType["MESSAGE"] = "message";
    INotificationType["FOLLOW_ACCEPTED"] = "followAccepted";
    INotificationType["LOGIN"] = "login";
    INotificationType["OTHER"] = "other";
})(INotificationType || (exports.INotificationType = INotificationType = {}));
