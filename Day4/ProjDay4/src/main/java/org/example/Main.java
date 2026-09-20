package org.example;

import java.util.*;

public class Main {
    public static void main(String[] args) {
    //Bai 1
//        ArrayList<Integer> list = new ArrayList<>();
//        list.add(10);
//        list.add(20);
//        list.add(30);
//        list.add(40);
//        list.add(50);
//
//        for(Integer num: list) {
//            System.out.println(num);
//        }
     //Bai 2
//        ArrayList<Integer> list = new ArrayList<>();
//        list.add(10);
//        list.add(20);
//        list.add(30);
//
//        int sum = 0;
//
//        for(Integer num: list) {
//            sum = sum + num;
//        }
//
//        System.out.println("Tong = " +  sum);

      //Bai 3
//        ArrayList<Integer> list = new ArrayList<>();
//        list.add(10);
//        list.add(50);
//        list.add(20);
//        list.add(30);
//
//        int max = list.get(0);
//        for(Integer num: list) {
//            if(num > max) {
//                max = num;
//            }
//        }
//
//        System.out.println("Gia tri max la: " + max);

        //Bai 4
//
//        Student student1 = new Student("An", 20, 8.5);
//        Student student2 = new Student("Binh", 21, 7.0);
//        Student student3 = new Student("Cuong", 22, 9.2);
//
//
//        ArrayList<Student> students = new ArrayList<>();
//        students.add(student1);
//        students.add(student2);
//        students.add(student3);
//
//        for(Student student: students) {
//            student.displayInfo();
//        }


        //Bai 5
//        Student student1 = new Student("An", 20, 8.5);
//        Student student2 = new Student("Binh", 21, 9.5);
//        Student student3 = new Student("Cuong", 22, 9.2);
//
//
//        ArrayList<Student> students = new ArrayList<>();
//        students.add(student1);
//        students.add(student2);
//        students.add(student3);
//
//        //Nen luu full thong tin sinh vien => sau nay can trich xuat nhieu thong tin
//        Student maxStudent = students.get(0);
//
//        for(Student student: students) {
//            if (student.getGpa() > maxStudent.getGpa()) {
//                maxStudent = student;
//            }
//        }
//
//        System.out.println("Sinh vien GPA cao nhat: ");
//        System.out.println(maxStudent.getName());
//        System.out.println(maxStudent.getGpa());


        //Bai 6
//        Student student1 = new Student("An", 20, 8.5);
//        Student student2 = new Student("Binh", 21, 9.5);
//        Student student3 = new Student("Cuong", 22, 9.2);
//
//
//        ArrayList<Student> students = new ArrayList<>();
//        students.add(student1);
//        students.add(student2);
//        students.add(student3);
//
//        double sumGpa = 0;
//        for(Student student: students) {
//            sumGpa += student.getGpa();
//        }
//
//        int studentCount = students.size();
//
//        double averageGpa = sumGpa/studentCount;
//
//        System.out.println("Trung binh Gpa: " + averageGpa);

        //Bai 7
//        Scanner scanner = new Scanner(System.in);
//        Student student1 = new Student("An", 20, 8.5);
//        Student student2 = new Student("Binh", 21, 9.5);
//        Student student3 = new Student("Cuong", 22, 9.2);
//
//
//        ArrayList<Student> students = new ArrayList<>();
//        students.add(student1);
//        students.add(student2);
//        students.add(student3);
//
//        System.out.print("Nhap ten can tim kiem: ");
//        String foundName = scanner.nextLine();
//
//        boolean isFound = false;
//        for(Student s: students) {
//            if(s.getName().equalsIgnoreCase(foundName)) {
//                isFound = true;
//                System.out.println("Tim thay sinh vien: ");
//                System.out.println("Ten: " + s.getName());
//                System.out.println("Tuoi: " + s.getAge());
//                System.out.println("GPA: " + s.getGpa());
//                break;
//            }
//        }
//
//        if(!isFound) {
//            System.out.println("Khong tim thay sinh vien");
//        }


        //Bai 8
//        Student student1 = new Student("An", 20, 8.5);
//        Student student2 = new Student("Binh", 21, 9.5);
//        Student student3 = new Student("Cuong", 22, 9.2);
//
//
//        ArrayList<Student> students = new ArrayList<>();
//        students.add(student1);
//        students.add(student2);
//        students.add(student3);
//
//        Scanner sc = new Scanner(System.in);
//        System.out.print("Nhap ten can xoa: ");
//        String deleteName = sc.nextLine();
//
//        //Khong nen xoa trong vong lap for-each => se bi loi ConcurrentModificationException
//        Student studentToRemove = null;
//        for(Student s: students) {
//            if(s.getName().equalsIgnoreCase(deleteName)) {
//                studentToRemove = s;
//                break;
//            }
//        }
//
//        if(studentToRemove != null) {
//            students.remove(studentToRemove);
//        } else {
//            System.out.println("Khong tim thay sinh vien can xoa");
//            return;
//        }
//
//
//
//        System.out.println("Danh sach sau khi xoa: ");
//        for(Student s: students) {
//            s.displayInfo();
//        }



        //Bai 9
//        Student student1 = new Student("An", 20, 8.5);
//        Student student2 = new Student("Binh", 21, 9.5);
//        Student student3 = new Student("Cuong", 22, 9.2);
//
//
//        ArrayList<Student> students = new ArrayList<>();
//        students.add(student1);
//        students.add(student2);
//        students.add(student3);
//
//        Scanner sc = new Scanner(System.in);
//        System.out.print("Nhap ten can sua thong tin: ");
//        String editName = sc.nextLine();
//
//        Student editInfoStudent = null;
//        for(Student student: students) {
//            if(student.getName().equalsIgnoreCase(editName)) {
//                editInfoStudent = student;
//                break;
//            }
//        }
//
//        if(editInfoStudent != null) {
//            System.out.println("Nhap GPA moi cho " + editInfoStudent.getName() + ": ");
//            double newGpa = sc.nextDouble();
//            editInfoStudent.setGpa(newGpa);
//        } else {
//            System.out.println("Khong tim thay sinh vien");
//            return;
//        }
//
//        System.out.println("Danh sach sau khi xoa: ");
//        for(Student s: students) {
//            s.displayInfo();
//        }


    //LinkedList = lam viec nhu ArrayList nhung co them 1 so phuong thuc lien quan den node (phan tu) => co the thao
    // tac them/xoa/sua node nhanh hon ArrayList
    //=> Là một danh sách liên kết, trong đó mỗi phần tử (node) chứa dữ liệu và một tham chiếu đến phần tử tiếp theo
    // trong danh sách. Điều này cho phép LinkedList dễ dàng thêm hoặc xóa phần tử ở bất kỳ vị trí nào trong danh sách
    // mà không cần phải di chuyển các phần tử khác như trong ArrayList. Tuy nhiên, việc truy cập phần tử ở giữa danh
    // sách có thể chậm hơn so với ArrayList vì phải duyệt qua các node để tìm kiếm phần tử đó.

//    //Khởi tạo
//    LinkedList<Integer> linkedList = new LinkedList<>();
//
//    //Thêm phần tử vào LinkedList
//    linkedList.add(10);
//
//
//    //Thêm đầu
//    linkedList.addFirst(5);
//
//    //Thêm cuối
//    linkedList.addLast(15);
//
//    //Xóa đầu
//    linkedList.removeFirst();
//
//    //Xóa cuối
//    linkedList.removeLast();
//
//    //Lấy đầu
//    int firstElement = linkedList.getFirst();
//
//    //Lấy cuối
//    int lastElement = linkedList.getLast();
//
//    for(Integer num: linkedList) {
//        System.out.println(num);
//    }

//        LinkedList<Integer> nums = new LinkedList<>();
//        nums.add(10);
//        nums.add(20);
//        nums.add(30);
//        nums.add(40);
//        nums.add(50);
//
//        nums.addFirst(5);
//
//        nums.addLast(60);
//
//        nums.removeFirst();
//
//        nums.removeLast();
//
//        int total = 0;
//
//        for(Integer num: nums) {
//            total += num;
//        }
//
//        System.out.println("Total: " + total);
//
//        LinkedList<Student> students = new LinkedList<>();
//
//        Student student1 = new Student("An", 20, 8.5);
//        Student student2 = new Student("Binh", 21, 9.5);
//        Student student3 = new Student("Cuong", 22, 9.2);
//
//
//        students.add(student1);
//        students.add(student2);
//        students.add(student3);
//
//        for(Student s: students) {
//            System.out.println(s.toString());
//        }




//    //HashSet = Là một tập hợp (set) không có thứ tự, trong đó mỗi phần tử là duy nhất.
//    // HashSet sử dụng một bảng băm (hash table) để lưu trữ các phần tử, cho phép truy cập nhanh và hiệu quả.
//    // Tuy nhiên, do không có thứ tự, các phần tử trong HashSet có thể được lưu trữ ở bất kỳ vị trí nào trong bảng băm,
//    // và không đảm bảo rằng chúng sẽ được trả về theo thứ tự đã thêm vào.
//
//    //Khởi tạo
//    HashSet<String> hashSet = new HashSet<>();
//
//    //Thêm phần tử vào HashSet
//    hashSet.add("Apple");
//    hashSet.add("Banana");
//    hashSet.add("Orange");
//
//    //Xóa phần tử
//    hashSet.remove("Banana");
//
//    //Kiểm tra phần tử có tồn tại không
//    boolean hasApple = hashSet.contains("Apple");
//
//    //Kích thước
//    int size = hashSet.size();

//        HashSet<String> programmingLanguages = new HashSet<>();
//        programmingLanguages.add("Java");
//        programmingLanguages.add("Spring");
//        programmingLanguages.add("Java");
//        programmingLanguages.add("React");

//        boolean isHave = false;
//        for(String s: programmingLanguages) {
//            if(s.contains("Spring")) {
//                isHave = true;
//                System.out.println("Có tồn tại");
//                break;
//            }
//        }
//
//        if(!isHave) {
//            System.out.println("Không tìm thấy");
//        }

//        programmingLanguages.remove("React");
//
//        for(String result: programmingLanguages) {
//            System.out.println(result);
//        }
//
//        System.out.println(programmingLanguages.size());

//        HashSet<Integer> numbers = new HashSet<>();
//        numbers.add(1);
//        numbers.add(2);
//        numbers.add(2);
//        numbers.add(3);
//        numbers.add(3);
//        numbers.add(3);
//
//        System.out.println(numbers.size());




//        //HashMap = Là một cấu trúc dữ liệu lưu trữ các cặp key-value, trong đó mỗi key là duy nhất và được ánh xạ đến một giá trị.
//        //HashMap sử dụng một bảng băm (hash table) để lưu trữ các cặp key-value, cho phép truy cập nhanh và hiệu quả.
//        // Tuy nhiên, do không có thứ tự, các cặp key-value trong HashMap
//        // có thể được lưu trữ ở bất kỳ vị trí nào trong bảng băm, và không đảm bảo rằng chúng sẽ được trả về theo thứ tự đã thêm vào.
//
//        //Khởi tạo
//        HashMap<String, Integer> hashMap = new HashMap<>();
//
//        //Thêm phần tử vào HashMap
//        hashMap.put("Apple", 1);
//
//        //Lấy giá trị theo key
//        int appleValue = hashMap.get("Apple");
//
//        //Xóa phần tử theo key
//        hashMap.remove("Apple");
//
//        //Kiểm tra key có tồn tại không
//        boolean hasAppleKey = hashMap.containsKey("Apple");
//
//        //Kiểm tra value có tồn tại không
//        boolean hasValue1 = hashMap.containsValue(1);
//
//        //Duyệt hashMap
//        for(Map.Entry<String, Integer> entry: hashMap.entrySet()) {
//            String key = entry.getKey();
//            Integer value = entry.getValue();
//            System.out.println("Key: " + key + ", Value: " + value);
//        }



        HashMap<String, Integer> scores = new HashMap<>();
        scores.put("An", 8);
        scores.put("Binh", 9);
        scores.put("Cuong", 10);

//        for(String name: scores.keySet()) {
//            Integer score = scores.get(name);
//            System.out.println("Name: " + name + ", Score: " + score);
//        }
//
//        Scanner sc = new Scanner(System.in);
//        System.out.print("Nhap ten can tim diem: ");
//        String searchName = sc.nextLine();
//
//        for(String name: scores.keySet()) {
//            if(name.equalsIgnoreCase(searchName)) {
//                Integer score = scores.get(name);
//                System.out.println("Diem cua " + name + " la: " + score);
//                break;
//            }
//        }


//        double totalScore = 0.0;
//        for(String name: scores.keySet()) {
//            Integer score = scores.get(name);
//            totalScore += score;
//        }
//        double totalScore = 0.0;
//
//        System.out.println("Average score: " + totalScore/scores.size());


//        int maxScore = Integer.MIN_VALUE;
//        String topStudent = "";
//
//        for(String name: scores.keySet()) {
//            int score = scores.get(name);
//
//            if(score > maxScore) {
//                maxScore = score;
//                topStudent = name;
//            }
//        }
//
//        System.out.println("Sinh vien diem cao nhat: ");
//        System.out.println("Ten: " + topStudent);
//        System.out.println("Diem: " + maxScore);

//        boolean isFound = false;
//        String foundName = "Trung";
//        for(String name: scores.keySet()) {
//            if(name.contains(foundName)){
//                isFound = true;
//                break;
//            }
//        }
//
//        if(isFound) {
//            scores.remove(foundName);
//        } else {
//            System.out.println("Khong tim thay");
//            return;
//        }
//
//        System.out.println("Danh sach sau khi cap nhat: ");
//        for(String name: scores.keySet()) {
//            Integer score = scores.get(name);
//            System.out.println("Name: " + name + ", Score: " + score);
//        }

    }
}