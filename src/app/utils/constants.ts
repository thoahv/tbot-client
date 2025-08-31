export enum ObjectLocalStorage {
    CURRENT_USER = 'currentUser',
    CURRENT_TASK = 'currentTask',
    CURRENT_SELECT_MOBILE = 'currentSelectMobile',
    CURRENT_PEOPLE_INFO_NEW_SIM = 'currentPeopleInfoNewsim',
    FCM_SUBSCRIBE = 'currentFcmSub',
    CURRENT_USERNAME_LOGIN = 'currentUsername',
    CURRENT_TASK_UPDATE_INFO = 'currentTaskUpdateInfo',
}

export class TaskTelecom {
    static ACTION = {
        new_sim: {
            value: 'new_sim',
            label: 'Đăng ký mới'
        },
        change_info: {
            value: 'change_info',
            label: 'Cập nhật TTTB'
        },
        change_sim: {
            value: 'change_sim',
            label: 'Đổi sim'
        },
        change_user_info: {
            value: 'change_user_info',
            label: 'Đổi thông tin'
        }
    };
}
export enum TaskTelecomStatus {
    STATUS_CANCEL = -1,
    STATUS_INIT = 0,
    STATUS_PROCESSING = 2, //giao dịch viên đã bấm tiếp nhận yêu cầu
    // STATUS_PROCESS_TO_MNO = 3, //Đã đẩy sang đối tác nhà mạng
    STATUS_REJECT = 4, //Đấu nối sang nhà mạng thất bại
    STATUS_SUCCESS = 1, //Thành công
    STATUS_NEW_ORDER = 5,
    STATUS_SUCCESS_PART = 11, // THành công 1 phần
}
