
from sqlalchemy.orm import sessionmaker

sessionLocal = sesstionmaker(autocommit=False, autoflush=False,)