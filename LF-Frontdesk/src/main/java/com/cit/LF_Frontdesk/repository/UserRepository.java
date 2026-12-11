package com.cit.LF_Frontdesk.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.cit.LF_Frontdesk.Model.User;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsernameAndPassword(String username, String password);
    boolean existsByUsername(String username); // 🔧 Add this line
}
