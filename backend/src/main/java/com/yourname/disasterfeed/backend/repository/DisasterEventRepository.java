package com.yourname.disasterfeed.backend.repository;

import com.yourname.disasterfeed.backend.model.DisasterEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DisasterEventRepository
        extends JpaRepository<DisasterEvent, Long> {
}
