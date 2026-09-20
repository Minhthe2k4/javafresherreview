package com.example.educraft.config;

import com.example.educraft.model.*;
import com.example.educraft.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.*;

@Configuration
public class DatabaseSeeder {

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Bean
    CommandLineRunner initDatabase(
            UserRepository userRepository,
            RoleRepository roleRepository,
            ProfileRepository profileRepository,
            CategoryRepository categoryRepository,
            CourseRepository courseRepository,
            StudyGroupRepository studyGroupRepository,
            DiscussionPostRepository discussionPostRepository,
            CartRepository cartRepository,
            CartItemRepository cartItemRepository,
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository
    ) {
        return args -> {
            // Check if database is already seeded
            if (userRepository.count() > 0) {
                System.out.println("====== Database already contains data. Seeding skipped. ======");
                return;
            }

            System.out.println("====== Starting Database Seeding ======");

            // 1. Seed Roles
            // In Role.java, the role name field is named 'userName'
            Role roleAdmin = new Role();
            roleAdmin.setRoleName(AppRole.ROLE_ADMIN);

            Role roleInstructor = new Role();
            roleInstructor.setRoleName(AppRole.ROLE_INSTRUCTOR);

            Role roleUser = new Role();
            roleUser.setRoleName(AppRole.ROLE_USER);

            roleRepository.save(roleAdmin);
            roleRepository.save(roleInstructor);
            roleRepository.save(roleUser);
            System.out.println("Seeded Roles: ROLE_ADMIN, ROLE_INSTRUCTOR, ROLE_USER");

            // 2. Seed Users
            // Admin User
            User admin = new User();
            admin.setUserName("admin");
            admin.setEmail("admin@educraft.edu.vn");
            admin.setPassword(passwordEncoder.encode("admin123")); // In a real app, this should be encoded.
            
            // Instructors
            User instructorJohn = new User();
            instructorJohn.setUserName("john_doe");
            instructorJohn.setEmail("john.doe@educraft.edu.vn");
            instructorJohn.setPassword(passwordEncoder.encode("john123"));

            User instructorAlice = new User();
            instructorAlice.setUserName("alice_smith");
            instructorAlice.setEmail("alice.smith@educraft.edu.vn");
            instructorAlice.setPassword(passwordEncoder.encode("alice123"));

            // Students
            User studentNam = new User();
            studentNam.setUserName("nam_nguyen");
            studentNam.setEmail("nam.nguyen@gmail.com");
            studentNam.setPassword(passwordEncoder.encode("nam123"));

            User studentMinh = new User();
            studentMinh.setUserName("minh_tran");
            studentMinh.setEmail("minh.tran@gmail.com");
            studentMinh.setPassword(passwordEncoder.encode("minh123"));

            User studentHoa = new User();
            studentHoa.setUserName("hoa_le");
            studentHoa.setEmail("hoa.le@gmail.com");
            studentHoa.setPassword(passwordEncoder.encode("hoa123"));

            User studentBinh = new User();
            studentBinh.setUserName("binh_pham");
            studentBinh.setEmail("binh.pham@gmail.com");
            studentBinh.setPassword(passwordEncoder.encode("binh123"));

            User studentLan = new User();
            studentLan.setUserName("lan_vu");
            studentLan.setEmail("lan.vu@gmail.com");
            studentLan.setPassword(passwordEncoder.encode("lan123"));

            // Save Users to generate IDs
            userRepository.saveAll(Arrays.asList(admin, instructorJohn, instructorAlice, studentNam, studentMinh, studentHoa, studentBinh, studentLan));
            System.out.println("Seeded 8 Users (1 Admin, 2 Instructors, 5 Students).");

            // Define User-Role associations (Role is the owner of the relation in Role.java)
            roleAdmin.getUsers().add(admin);
            admin.getRoles().add(roleAdmin);

            roleInstructor.getUsers().addAll(Arrays.asList(instructorJohn, instructorAlice));
            instructorJohn.getRoles().add(roleInstructor);
            instructorAlice.getRoles().add(roleInstructor);

            roleUser.getUsers().addAll(Arrays.asList(studentNam, studentMinh, studentHoa, studentBinh, studentLan));
            studentNam.getRoles().add(roleUser);
            studentMinh.getRoles().add(roleUser);
            studentHoa.getRoles().add(roleUser);
            studentBinh.getRoles().add(roleUser);
            studentLan.getRoles().add(roleUser);

            // Re-save roles to persist the relationships in the UserRole join table
            roleRepository.saveAll(Arrays.asList(roleAdmin, roleInstructor, roleUser));
            System.out.println("Mapped User-Role relationships.");

            // 3. Seed Profiles for Users (Profile is the owner of the relationship in Profile.java)
            Profile profileAdmin = new Profile(null, "System Administrator", "Quản trị viên hệ thống EduCraft", "avatar_admin.png", admin);
            Profile profileJohn = new Profile(null, "John Doe", "Senior Java Engineer & Curriculum Architect", "avatar_john.png", instructorJohn);
            Profile profileAlice = new Profile(null, "Alice Smith", "UI/UX Designer & Creative Art Director", "avatar_alice.png", instructorAlice);
            Profile profileNam = new Profile(null, "Nguyễn Văn Nam", "Học viên đam mê chinh phục Backend Java", "avatar_nam.png", studentNam);
            Profile profileMinh = new Profile(null, "Trần Đức Minh", "Software engineering freshman eager to learn Fullstack", "avatar_minh.png", studentMinh);
            Profile profileHoa = new Profile(null, "Lê Thị Hoa", "Frontend developer switching to backend", "avatar_hoa.png", studentHoa);
            Profile profileBinh = new Profile(null, "Phạm Thanh Bình", "Data science student learning system design", "avatar_binh.png", studentBinh);
            Profile profileLan = new Profile(null, "Vũ Thị Lan", "Web enthusiast focusing on Spring Boot Rest API", "avatar_lan.png", studentLan);

            profileRepository.saveAll(Arrays.asList(profileAdmin, profileJohn, profileAlice, profileNam, profileMinh, profileHoa, profileBinh, profileLan));
            System.out.println("Seeded Profiles for all users.");

            // 4. Seed Categories
            Category catDev = new Category(null, "Software Development", "Programming languages, Frameworks, and Tools");
            Category catDesign = new Category(null, "Design", "UI/UX Design, Photoshop, Figma, and Video Editing");
            Category catData = new Category(null, "Data Science", "SQL, Python, Machine Learning, and Big Data");
            Category catBusiness = new Category(null, "Business", "Marketing, Finance, Project Management, and Agile");
            Category catLanguage = new Category(null, "Languages", "English, Japanese, Korean, and French communication");

            categoryRepository.saveAll(Arrays.asList(catDev, catDesign, catData, catBusiness, catLanguage));
            System.out.println("Seeded 5 Categories.");

            // 5. Seed Courses (Course has @ManyToOne User pointing to instructor and @ManyToOne Category)
            Course javaBootcamp = new Course(null, "Java Spring Boot Masterclass", "Khóa học Spring Boot thực chiến từ cơ bản tới nâng cao", 1500000.0, "spring_boot_course.png", 50, instructorJohn, catDev);
            Course devopsCourse = new Course(null, "Docker & Kubernetes for Java Devs", "Triển khai ứng dụng Spring Boot lên Docker, Kubernetes và AWS CI/CD", 1800000.0, "devops_course.png", 30, instructorJohn, catDev);
            Course dsaCourse = new Course(null, "Data Structures & Algorithms in Java", "Luyện thuật toán và cấu trúc dữ liệu cho phỏng vấn FAANG", 950000.0, "dsa_course.png", 100, instructorJohn, catDev);
            
            Course figmaMastery = new Course(null, "Figma UI/UX Advanced Course", "Thiết kế giao diện đẹp mắt, tăng trải nghiệm người dùng với Figma và Design System", 1200000.0, "figma_course.png", 40, instructorAlice, catDesign);
            Course webDesign = new Course(null, "Mobile App Design Guidelines", "Quy chuẩn thiết kế giao diện chuẩn iOS & Android", 1100000.0, "mobile_design_course.png", 60, instructorAlice, catDesign);
            Course webFrontend = new Course(null, "ReactJS & TailwindCSS Fundamentals", "Tự tay dựng landing page và ứng dụng quản lý với ReactJS và TailwindCSS", 1300000.0, "react_course.png", 80, instructorAlice, catDesign);
            
            courseRepository.saveAll(Arrays.asList(javaBootcamp, devopsCourse, dsaCourse, figmaMastery, webDesign, webFrontend));
            System.out.println("Seeded 6 Courses created by Instructors.");

            // 6. Seed Study Groups (User is the owner of UserGroup relationship)
            StudyGroup groupSpring = new StudyGroup(null, "Spring Boot Enthusiasts", "Nhóm cùng tiến nghiên cứu Spring Security, JPA & Microservices", null);
            StudyGroup groupFigma = new StudyGroup(null, "Figma Design & Chill", "Nơi chia sẻ các template, design system và UI kits mới nhất", null);
            StudyGroup groupDsa = new StudyGroup(null, "FAANG Leetcode Challenger", "Luyện 3 bài Leetcode mỗi ngày cùng nhau", null);

            studyGroupRepository.saveAll(Arrays.asList(groupSpring, groupFigma, groupDsa));
            System.out.println("Seeded 3 Study Groups.");

            // Associate users to groups (owning side is User.studyGroups)
            studentNam.getStudyGroups().addAll(Arrays.asList(groupSpring, groupDsa));
            studentMinh.getStudyGroups().addAll(Arrays.asList(groupSpring, groupFigma));
            studentHoa.getStudyGroups().add(groupSpring);
            studentBinh.getStudyGroups().add(groupDsa);
            studentLan.getStudyGroups().addAll(Arrays.asList(groupFigma, groupDsa));
            instructorJohn.getStudyGroups().add(groupSpring);
            instructorAlice.getStudyGroups().add(groupFigma);

            userRepository.saveAll(Arrays.asList(studentNam, studentMinh, studentHoa, studentBinh, studentLan, instructorJohn, instructorAlice));
            System.out.println("Mapped members into Study Groups.");

            // 7. Seed Discussion Posts
            DiscussionPost post1 = new DiscussionPost(null, "Làm sao để cấu hình Spring Security cho H2 Console?", "Mình gặp lỗi 403 Forbidden khi truy xuất h2-console dù đã permitAll. Có ai biết cách xử lý không?", new Date(), studentNam);
            DiscussionPost post2 = new DiscussionPost(null, "Kinh nghiệm học cấu trúc dữ liệu và giải thuật", "Nên giải Leetcode theo chủ đề hay giải ngẫu nhiên vậy mọi người?", new Date(), studentBinh);
            DiscussionPost post3 = new DiscussionPost(null, "Flexbox vs CSS Grid - Khi nào nên dùng loại nào?", "Cho mình xin gợi ý về trường hợp tối ưu của 2 công nghệ này khi thiết kế layout.", new Date(), studentMinh);
            DiscussionPost post4 = new DiscussionPost(null, "Tài liệu tự học Figma chuyên sâu", "Chia sẻ cho các bạn một số channel Youtube uy tín để tự học Figma nhé.", new Date(), instructorAlice);
            DiscussionPost post5 = new DiscussionPost(null, "Nên học JPA hay MyBatis cho dự án lớn?", "Mong các anh chị đi trước chỉ giáo xem framework ORM nào phù hợp hơn cho doanh nghiệp.", new Date(), studentHoa);

            discussionPostRepository.saveAll(Arrays.asList(post1, post2, post3, post4, post5));
            System.out.println("Seeded 5 Discussion Posts.");

            // 8. Seed Carts and Cart Items
            // Cart for Nam (Total: 2700000.0 for Java Bootcamp + Figma Mastery)
            Cart cartNam = new Cart(null, 2700000.0, studentNam, new ArrayList<>());
            cartRepository.save(cartNam);
            CartItem itemNam1 = new CartItem(null, 1, 1500000.0, cartNam, javaBootcamp);
            CartItem itemNam2 = new CartItem(null, 1, 1200000.0, cartNam, figmaMastery);
            cartItemRepository.saveAll(Arrays.asList(itemNam1, itemNam2));

            // Cart for Minh (Total: 1800000.0 for DevOps Course)
            Cart cartMinh = new Cart(null, 1800000.0, studentMinh, new ArrayList<>());
            cartRepository.save(cartMinh);
            CartItem itemMinh1 = new CartItem(null, 1, 1800000.0, cartMinh, devopsCourse);
            cartItemRepository.save(itemMinh1);

            // Cart for Lan (Total: 2250000.0 for DSA Course + React Course)
            Cart cartLan = new Cart(null, 2250000.0, studentLan, new ArrayList<>());
            cartRepository.save(cartLan);
            CartItem itemLan1 = new CartItem(null, 1, 950000.0, cartLan, dsaCourse);
            CartItem itemLan2 = new CartItem(null, 1, 1300000.0, cartLan, webFrontend);
            cartItemRepository.saveAll(Arrays.asList(itemLan1, itemLan2));

            System.out.println("Seeded Carts and Cart Items for students.");

            // 9. Seed Orders and Order Items
            // Order 1 placed by studentNam (Total: 3300000.0 for Java Bootcamp + DevOps)
            Order order1 = new Order(null, new Date(), 3300000.0, OrderStatus.ORDERED, studentNam, new ArrayList<>());
            // Order 2 placed by studentMinh (Total: 950000.0 for DSA Course)
            Order order2 = new Order(null, new Date(), 950000.0, OrderStatus.ORDERED, studentMinh, new ArrayList<>());
            // Order 3 placed by studentHoa (Total: 1200000.0 for Figma Mastery)
            Order order3 = new Order(null, new Date(), 1200000.0, OrderStatus.PENDING, studentHoa, new ArrayList<>());
            orderRepository.saveAll(Arrays.asList(order1, order2, order3));

            OrderItem orderItem1_1 = new OrderItem(null, 1, 1500000.0, order1, javaBootcamp);
            OrderItem orderItem1_2 = new OrderItem(null, 1, 1800000.0, order1, devopsCourse);
            OrderItem orderItem2_1 = new OrderItem(null, 1, 950000.0, order2, dsaCourse);
            OrderItem orderItem3_1 = new OrderItem(null, 1, 1200000.0, order3, figmaMastery);
            orderItemRepository.saveAll(Arrays.asList(orderItem1_1, orderItem1_2, orderItem2_1, orderItem3_1));

            System.out.println("Seeded Orders and Order Items.");
            System.out.println("====== Database Seeding Completed Successfully! ======");
        };
    }
}
