 let coursce = [];
 let user = [];
let isAutoId = 1;



// let userStudyLearning = {
//     id: ,
//     name: ,
//     registeredCourses: [],
// }

let choice;
do {
    choice = +prompt(
        "===quản lý khóa học và người dùng đăng ký khóa học===\n"+
        "1. Quản lý khóa học\n"+
        "2. Quản lý người dùng\n"+
        "3. Thoát\n"+
        "Vui lòng chọn số:")
    switch (choice) {




        // Quản lý khóa học
        case 1:{
            let chosee
            do {
                chosee = prompt(
                    "===Quản lý khóa học===\n"+
                    "a. Thêm khóa học.\n"+
                    "b. Tìm kiếm khóa học theo tên\n"+
                    "c. xóa khóa học\n"+
                    "d. thoát\n"+
                    "Vui lòng nhập lựa chọn của bạn:  ")
                switch (chosee) {
                    case "a":{
                        let enterNameCousre;
                        while (true) {
                             enterNameCousre = prompt("Nhập vào tên khóa học")
                            let isDupliCase = coursce.some((coursces) => coursces.name === enterNameCousre)
                            if(isDupliCase){
                                alert("Tên môn học bị trùng vui lòng nhập lại!")
                            }else{
                                break;
                            }
                        }

                        let enterInstructorCousre = prompt("Nhập vào tên giảng viên")

                        let coursceStudyLearning = {
                                id: isAutoId++,
                                name: enterNameCousre,
                                instructor: enterInstructorCousre,
                                students:[],
                          }
                          coursce.push(coursceStudyLearning)

                        break;
                    }
                    case "b":{
                        let findName = prompt("Nhập tên khóa học muốn tìm kiếm")
                        let findCourse = coursce.find((coursces) => coursces.name === findName)
                        if (findCourse) {
                            
                                console.log(`
                                    => Danh sách khóa học tìm thấy theo tên
                                     ID:${isAutoId} 
                                     Tên Khóa học: ${value.name} 
                                     Tên Giảng viên: ${value.instructor}`);
                                
                            
                        } else {
                            alert("Không tìm thấy tên khóa học!")
                        }
                        break;
                    }
                    case "c":{
                        let findId = +prompt("Nhập tên khóa học muốn xóa")
                        let findCourse = coursce.find((coursces) => coursces.id === findId)
                        if (findCourse) {
                           coursce = coursce.filter((coursces)=> coursces.id !== findId)
                        }else{
                             alert("Không tìm thấy khóa học!");
                        }

                        user.forEach((users) =>{
                            users.registeredCourses = user.registeredCourses.filter((couserId)=> couserId !== findId)

                        })
                            alert("Đã xóa khóa học và cập nhật người dùng!");
                        break;
                    }
                    case "d":{
                        alert("Thoát chương trình!!")
                        break;
                    }
                    default:
                        alert("Chữ bạn vừa nhập không nằm trong list! Vui lòng nhập lại");
                        break;
                }
            } while (chosee !== "d");
            break;
        }



            case 2: {
    let chooseUser;
    do {
        chooseUser = prompt(
            "=== Quản lý người dùng ===\n" +
            "a. Thêm người dùng mới\n" +
            "b. Đăng ký khóa học\n" +
            "c. Hủy đăng ký khóa học\n" +
            "d. Hiển thị khóa học của người dùng\n" +
            "e. Thoát\n" +
            "Chọn:"
        );

        switch (chooseUser) {

            // a. Thêm người dùng mới
            case "a": {
                let userName = prompt("Nhập tên người dùng:");

                let newUser = {
                    id: isAutoId++,
                    name: userName,
                    registeredCourses: []
                };

                user.push(newUser);
                alert("Thêm người dùng thành công!");
                break;
            }

            // b. Đăng ký khóa học
            case "b": {
                let userId = +prompt("Nhập ID người dùng:");
                let courseId = +prompt("Nhập ID khóa học:");

                let findUser = user.find(u => u.id === userId);
                let findCourse = coursce.find(c => c.id === courseId);

                if (!findUser || !findCourse) {
                    alert("Người dùng hoặc khóa học không tồn tại!");
                    break;
                }

                if (findUser.registeredCourses.includes(courseId)) {
                    alert("Người dùng đã đăng ký khóa học này!");
                    break;
                }

                // đăng ký 2 chiều
                findUser.registeredCourses.push(courseId);
                findCourse.students.push(userId);

                alert("Đăng ký khóa học thành công!");
                break;
            }

            // c. Hủy đăng ký khóa học
            case "c": {
                let userId = +prompt("Nhập ID người dùng:");
                let courseId = +prompt("Nhập ID khóa học muốn hủy:");

                let findUser = user.find(u => u.id === userId);
                let findCourse = coursce.find(c => c.id === courseId);

                if (!findUser || !findCourse) {
                    alert("Người dùng hoặc khóa học không tồn tại!");
                    break;
                }

                // kiểm tra đã đăng ký chưa
                if (!findUser.registeredCourses.includes(courseId)) {
                    alert("Người dùng chưa đăng ký khóa học này!");
                    break;
                }

                // hủy 2 chiều
                findUser.registeredCourses =
                    findUser.registeredCourses.filter(id => id !== courseId);

                findCourse.students =
                    findCourse.students.filter(id => id !== userId);

                alert("Hủy đăng ký khóa học thành công!");
                break;
            }

            // d. Hiển thị danh sách khóa học của người dùng
            case "d": {
                let userId = +prompt("Nhập ID người dùng:");
                let findUser = user.find(u => u.id === userId);

                if (!findUser) {
                    alert("Không tìm thấy người dùng!");
                    break;
                }

                if (findUser.registeredCourses.length === 0) {
                    alert("Người dùng chưa đăng ký khóa học nào!");
                    break;
                }

                console.log(`Danh sách khóa học của ${findUser.name}:`);
                findUser.registeredCourses.forEach(courseId => {
                    let course = coursce.find(c => c.id === courseId);
                    if (course) {
                        console.log(
                            `- ID: ${course.id}, Tên: ${course.name}, GV: ${course.instructor}`
                        );
                    }
                });
                break;
            }

            case "e":
                break;

            default:
                alert("Lựa chọn không hợp lệ!");
        }

    } while (chooseUser !== "e");
    break;
}







        case 3:{
            alert("Cảm pnw bạn đã sử dụng tính năng của tôi!");
            break;
        }
        default:
            alert("Số bạn chọn không hợp lệ vui lòng chọn lại!")
            break;
    }
} while (choice !== 3);